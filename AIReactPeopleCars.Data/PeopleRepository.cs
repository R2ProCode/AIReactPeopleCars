using Microsoft.EntityFrameworkCore;

namespace AIReactPeopleCars.Data;

public record PersonSummary(int Id, string FirstName, string LastName, int Age, int CarCount);
public record CarDetails(int Id, string Make, string Model, int Year);
public record PersonCars(int Id, string FirstName, string LastName, int Age, List<CarDetails> Cars);

public class PeopleRepository(AIReactPeopleCarsDataContext context)
{
    public async Task<List<PersonSummary>> SearchAsync(string search)
    {
        var people = context.People.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            people = people.Where(person => person.FirstName.Contains(term) || person.LastName.Contains(term) ||
                (person.FirstName + " " + person.LastName).Contains(term));
        }
        return await people.OrderBy(person => person.LastName).ThenBy(person => person.FirstName).ThenBy(person => person.Id)
            .Select(person => new PersonSummary(person.Id, person.FirstName, person.LastName, person.Age, person.Cars.Count))
            .ToListAsync();
    }

    public async Task<PersonSummary> AddAsync(string firstName, string lastName, int age)
    {
        var person = new Person { FirstName = firstName.Trim(), LastName = lastName.Trim(), Age = age };
        context.People.Add(person);
        await context.SaveChangesAsync();
        return new PersonSummary(person.Id, person.FirstName, person.LastName, person.Age, 0);
    }

    public async Task<PersonCars> GetCarsAsync(int id, string search)
    {
        var person = await context.People.AsNoTracking().Where(p => p.Id == id)
            .Select(p => new { p.Id, p.FirstName, p.LastName, p.Age }).FirstOrDefaultAsync();
        if (person == null) return null;
        var cars = context.Cars.AsNoTracking().Where(car => car.PersonId == id);
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            var isYear = int.TryParse(term, out var year);
            cars = cars.Where(car => car.Make.Contains(term) || car.Model.Contains(term) ||
                (isYear && car.Year == year));
        }
        var list = await cars.OrderBy(car => car.Make).ThenBy(car => car.Model).ThenBy(car => car.Year)
            .Select(car => new CarDetails(car.Id, car.Make, car.Model, car.Year)).ToListAsync();
        return new PersonCars(person.Id, person.FirstName, person.LastName, person.Age, list);
    }

    public async Task<CarDetails> AddCarAsync(int personId, string make, string model, int year)
    {
        if (!await context.People.AnyAsync(person => person.Id == personId)) return null;
        var car = new Car { PersonId = personId, Make = make.Trim(), Model = model.Trim(), Year = year };
        context.Cars.Add(car);
        await context.SaveChangesAsync();
        return new CarDetails(car.Id, car.Make, car.Model, car.Year);
    }

    public async Task<bool> DeleteCarsAsync(int personId)
    {
        if (!await context.People.AnyAsync(person => person.Id == personId)) return false;
        await context.Cars.Where(car => car.PersonId == personId).ExecuteDeleteAsync();
        return true;
    }
}
