async function GetBranches(){
    const response = await fetch("https://api.github.com/repos/ethan-heimer/playspy/branches");
    if(!response.ok){
        console.error("Could not fetch branches");
    }

    const data = await response.json();
    return data;
}

function CreateBranchLink(parent, dataObject){
    var a = document.createElement("a");
    a.classList+="branch_button"
    a.textContent = dataObject.name;
    a.href = `https://api.github.com/repos/ethan-heimer/playspy/zipball/${dataObject.name}`

    parent.appendChild(a);
}

async function Main(){
    const data = await GetBranches();

    for(var i in data){
        var container = document.getElementById("branch-container");
        CreateBranchLink(container, data[i]);
    }
}

Main();

