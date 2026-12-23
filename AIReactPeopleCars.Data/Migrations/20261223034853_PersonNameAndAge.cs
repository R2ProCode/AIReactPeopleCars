using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AIReactPeopleCars.Data.Migrations
{
    /// <inheritdoc />
    public partial class PersonNameAndAge : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Name",
                table: "People",
                newName: "FirstName");

            migrationBuilder.AddColumn<int>(
                name: "Age",
                table: "People",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "LastName",
                table: "People",
                type: "nvarchar(120)",
                maxLength: 120,
                nullable: false,
                defaultValue: "");

            // Preserve existing names by splitting at the first space.
            migrationBuilder.Sql("""
                UPDATE p
                SET FirstName = CASE WHEN CHARINDEX(' ', n.FullName) > 0
                        THEN LEFT(n.FullName, CHARINDEX(' ', n.FullName) - 1) ELSE n.FullName END,
                    LastName = CASE WHEN CHARINDEX(' ', n.FullName) > 0
                        THEN LTRIM(SUBSTRING(n.FullName, CHARINDEX(' ', n.FullName) + 1, 120)) ELSE '' END
                FROM People p
                CROSS APPLY (SELECT LTRIM(RTRIM(p.FirstName)) AS FullName) n;
                """);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("""
                UPDATE People SET FirstName = LEFT(
                    FirstName + CASE WHEN LastName = '' THEN '' ELSE ' ' + LastName END, 120);
                """);

            migrationBuilder.DropColumn(
                name: "Age",
                table: "People");

            migrationBuilder.DropColumn(
                name: "LastName",
                table: "People");

            migrationBuilder.RenameColumn(
                name: "FirstName",
                table: "People",
                newName: "Name");
        }
    }
}
