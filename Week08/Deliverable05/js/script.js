async function populate() {
    const requestURL =
        "https://mdn.github.io/learning-area/javascript/oojs/json/superheroes.json";
    const request = new Request(requestURL);

    const response = await fetch(request);
    const superHeroes = await response.json();

    // Pass only the data needed
    populateHeader({
        squadName: superHeroes.squadName,
        homeTown: superHeroes.homeTown,
        formed: superHeroes.formed
    });

    // Pass only the members array
    populateHeroes(superHeroes.members);
}

function populateHeader({squadName, homeTown, formed}) {
    const header = document.querySelector("header");

    const myH1 = document.createElement("h1");
    myH1.textContent = squadName;
    header.appendChild(myH1);

    const myPara = document.createElement("p");
    myPara.textContent = `Hometown: ${homeTown} // Formed: ${formed}`;
    header.appendChild(myPara);
}

function populateHeroes(members) {
    const section = document.querySelector("section");

    for (const hero of members) {
        const myArticle = document.createElement("article");
        const myH2 = document.createElement("h2");
        const myPara1 = document.createElement("p");
        const myPara2 = document.createElement("p");
        const myPara3 = document.createElement("p");
        const myList = document.createElement("ul");

        myH2.textContent = hero.name;
        myPara1.textContent = `Secret identity: ${hero.secretIdentity}`;
        myPara2.textContent = `Age: ${hero.age}`;
        myPara3.textContent = "Superpowers:";

        for (const power of hero.powers) {
            const listItem = document.createElement("li");
            listItem.textContent = power;
            myList.appendChild(listItem);
        }

        myArticle.appendChild(myH2);
        myArticle.appendChild(myPara1);
        myArticle.appendChild(myPara2);
        myArticle.appendChild(myPara3);
        myArticle.appendChild(myList);

        section.appendChild(myArticle);
    }
}

populate();
