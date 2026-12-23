using AIReactPeopleCars.Data;
using System.Diagnostics;

namespace AIReactPeopleCars.Web;

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        builder.Services.AddControllersWithViews();
        var connectionString = builder.Configuration.GetConnectionString("ConStr")
            ?? throw new InvalidOperationException("ConnectionStrings:ConStr is required.");
        builder.Services.AddScoped(_ => new AIReactPeopleCarsDataContext(connectionString));
        builder.Services.AddScoped<PeopleRepository>();

        var app = builder.Build();

        if (!app.Environment.IsDevelopment())
        {
            app.UseHsts();
        }

        //app.UseHttpsRedirection();
        app.UseStaticFiles();
        if (app.Environment.IsDevelopment())
        {
            var psi = new ProcessStartInfo
            {
                FileName = OperatingSystem.IsWindows() ? "cmd.exe" : "npm",
                Arguments = OperatingSystem.IsWindows() ? "/d /c npm run dev" : "run dev",
                WorkingDirectory = Path.Combine(app.Environment.ContentRootPath, "ClientApp"),
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            var spaProcess = new Process { StartInfo = psi };
            spaProcess.OutputDataReceived += (_, e) =>
            {
                if (e.Data != null) Console.WriteLine($"[Vite] {e.Data}");
            };
            spaProcess.ErrorDataReceived += (_, e) =>
            {
                if (e.Data != null) Console.Error.WriteLine($"[Vite] {e.Data}");
            };
            spaProcess.Start();
            spaProcess.BeginOutputReadLine();
            spaProcess.BeginErrorReadLine();
            app.Lifetime.ApplicationStopping.Register(() =>
            {
                if (spaProcess is { HasExited: false })
                {
                    try { spaProcess.Kill(true); }
                    catch (InvalidOperationException) { }
                }
            });
        }
        app.UseRouting();
        app.MapControllers();


        app.MapControllerRoute(
            name: "default",
            pattern: "{controller}/{action=Index}/{id?}");

        app.MapFallbackToFile("index.html");

        app.Run();
    }
}
