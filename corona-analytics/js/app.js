$(document).ready(function () {

    $.get("http://localhost:3000/areas", function (areas) {

        let totalCases = 0;
        let totalVaccinated = 0;

        let areaNames = [];
        let areaCases = [];

        areas.forEach(area => {
            totalCases += area.totalCases;
            totalVaccinated += area.vaccinated;

            areaNames.push(area.name);
            areaCases.push(area.totalCases);
        });

        $("#totalCases").text(totalCases);
        $("#totalVaccinated").text(totalVaccinated);

        new Chart(document.getElementById("areaChart"), {
            type: 'bar',
            data: {
                labels: areaNames,
                datasets: [{
                    label: 'Total Cases by Area',
                    data: areaCases,
                    backgroundColor: 'rgba(255, 99, 132, 0.5)'
                }]
            }
        });
    });

    $.get("http://localhost:3000/persons", function (persons) {

        let ageGroups = {
            "0-30": 0,
            "31-50": 0,
            "50+": 0
        };

        persons.forEach(person => {
            if (person.age <= 30) ageGroups["0-30"]++;
            else if (person.age <= 50) ageGroups["31-50"]++;
            else ageGroups["50+"]++;
        });

        new Chart(document.getElementById("ageChart"), {
            type: 'pie',
            data: {
                labels: Object.keys(ageGroups),
                datasets: [{
                    label: 'Age Distribution',
                    data: Object.values(ageGroups),
                    backgroundColor: [
                        'rgba(54, 162, 235, 0.5)',
                        'rgba(255, 206, 86, 0.5)',
                        'rgba(75, 192, 192, 0.5)'
                    ]
                }]
            }
        });
    });

});