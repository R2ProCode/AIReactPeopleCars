using Microsoft.EntityFrameworkCore;

namespace AIReactPeopleCars.Data;

public class AIReactPeopleCarsDataContext : DbContext
{
    private readonly string _connectionString;

    public AIReactPeopleCarsDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    public DbSet<Person> People { get; set; }
    public DbSet<Car> Cars { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(_connectionString);
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Person>().Property(person => person.FirstName).HasMaxLength(120).IsRequired();
        modelBuilder.Entity<Person>().Property(person => person.LastName).HasMaxLength(120).IsRequired();
        modelBuilder.Entity<Car>().Property(car => car.Make).HasMaxLength(80).IsRequired();
        modelBuilder.Entity<Car>().Property(car => car.Model).HasMaxLength(80).IsRequired();
        modelBuilder.Entity<Person>().HasMany(person => person.Cars).WithOne(car => car.Person)
            .HasForeignKey(car => car.PersonId);
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}
