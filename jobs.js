


const urlBase = 'https://jobs-api19.p.rapidapi.com/jobs?limit=10';

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-host': 'jobs-api19.p.rapidapi.com',
        'x-rapidapi-key': '9de3d7d5e5msh6816d51bda81d5ap1833b6jsn92dd213cb229'
    }
};

fetch(urlBase, options).then(response => response.json()).then(data => {console.log(data);affichage(data)}).catch(error => {console.error('Error fetching jobs:', error);});
 
function affichage(data){
    //let sect=document.getElementById("sec1")
    let div = document.getElementById("d")
    div.innerHTML = "" //efface l'ancien contenu 
    data.forEach(e=>{
        let jDiv=document.createElement("div")
        let titre = document.createElement("h2")
        titre.textContent = e.job_title
        jDiv.appendChild(titre);

        let tcomp = document.createElement("p");
        tcomp.textContent = `Company: ${e.company}`;
        jDiv.appendChild(tcomp);
        let tloc = document.createElement("p");
        tloc.textContent = `Location: ${e.location}`;
        jDiv.appendChild(tloc);
        div.appendChild(jDiv);
    })}

    function filterselonplace(){
        
    }