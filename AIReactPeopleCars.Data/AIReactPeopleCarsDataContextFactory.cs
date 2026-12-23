using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AIReactPeopleCars.Data;

public class AIReactPeopleCarsDataContextFactory : IDesignTimeDbContextFactory<AIReactPeopleCarsDataContext>
{
    public AIReactPeopleCarsDataContext CreateDbContext(string[] args)
    {
        var config = new ConfigurationBuilder()
           .SetBasePath(Path.Combine(Directory.GetCurrentDirectory(), 
           $"..{Path.DirectorySeparatorChar}AIReactPeopleCars.Web"))
           .AddJsonFile("appsettings.json")
           .AddJsonFile("appsettings.local.json", optional: true, reloadOnChange: true).Build();

        var connectionString = Environment.GetEnvironmentVariable("ConnectionStrings__ConStr")
            ?? config.GetConnectionString("ConStr")
            ?? throw new InvalidOperationException("ConnectionStrings:ConStr is required.");
        return new AIReactPeopleCarsDataContext(connectionString);
    }
}
