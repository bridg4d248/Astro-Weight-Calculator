
 var planets = [ 
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];
     
        var selectElement = document.getElementById("planets");
        planets.forEach(function(planet) {
            var option = document.createElement("option");
            option.value = planet[0];
            option.textContent = planet[0];
            selectElement.appendChild(option);
        });

    function calculateWeight(weight, planetName) { 
        weight = Number(weight);
        const planet = planets.find(p => p[0] === planetName);
        // 2. Write the code to return the correct weight 
        return weight * planet[1];
    } 

    function handleClickEvent(e) { 
        var userWeight = Number(document.getElementById("user-weight").value);  
        var planetName = document.getElementById("planets").value; 
        var result = calculateWeight(userWeight, planetName).toFixed(2);
    
        document.getElementById("output").textContent = `If you were on ${planetName}, you would weigh ${result}lbs!`;
    }

        document.getElementById("calculate-button").onclick = handleClickEvent;
        
        // Bonus Challenges 
        // 8. Reverse the drop down order so that the sun is first.
    
