$(document).ready(function () {
  function loadPersons() {
    $.get("http://localhost:3000/persons", function (persons) {
      $("#personTable tbody").empty();

      persons.forEach((person) => {
        let badge = person.vaccinated
          ? '<span class="badge badge-yes">Vaccinated</span>'
          : '<span class="badge badge-no">Not Vaccinated</span>';

        $("#personTable tbody").append(`
          <tr>
            <td>${person.name}</td>
            <td>${person.age}</td>
            <td>${person.disease}</td>
            <td>${badge}</td>
            <td>${person.area}</td>
          </tr>
        `);
      });
    });
  }

  loadPersons();

  // Simple search filter
  $("#searchInput").on("keyup", function () {
    let value = $(this).val().toLowerCase();
    $("#personTable tbody tr").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });
});
