/* ============================================================
   BASE DE DONNÉES SIMPLIFIÉE (TRAVAILLEURS + OFFRES)
   ============================================================ */

// Liste des travailleurs pour l’ensemble du site
const workers = [
    {
        id: 1,
        name: "Salif Ouédraogo",
        metier: "Électricien",
        photo: "https://img.icons8.com/color/96/engineer.png",
        ville: "Ouagadougou",
        secteur: "Secteur 19",
        note: 4.8,
        description: "Expert en installation électrique domestique, dépannage et mise aux normes.",
        phone: "+226 70 00 00 01",
        catalogue: [
            "Installation de compteur",
            "Câblage maison",
            "Réparation prises",
            "Remplacement disjoncteur"
        ]
    },
    {
        id: 2,
        name: "Mariam Zongo",
        metier: "Électricien",
        photo: "https://img.icons8.com/color/96/engineering.png",
        ville: "Ouagadougou",
        secteur: "Zone du Bois",
        note: 4.6,
        description: "Spécialiste en câblage domestique, compteurs et dépannage rapide.",
        phone: "+226 70 22 11 45",
        catalogue: [
            "Installation compteur SONABEL",
            "Câblage bâtiment",
            "Installation lampes LED"
        ]
    },
    {
        id: 10,
        name: "Ibrahim Sawadogo",
        metier: "Plombier",
        photo: "https://img.icons8.com/color/96/plumber.png",
        ville: "Ouagadougou",
        secteur: "Pissy",
        note: 4.7,
        description: "Réparation fuites, installation sanitaire, débouchage canalisation.",
        phone: "+226 78 55 66 11",
        catalogue: [
            "Réparation fuite",
            "Installation sanitaire",
            "Débouchage WC"
        ]
    },
    {
        id: 11,
        name: "Fatoumata Ouédraogo",
        metier: "Plombier",
        photo: "https://img.icons8.com/color/96/pipe-wrench.png",
        ville: "Ouagadougou",
        secteur: "Zone 1",
        note: 4.5,
        description: "Plombière spécialisée en installations domestiques et réparation équipements.",
        phone: "+226 74 21 45 66",
        catalogue: [
            "Installation chauffe-eau",
            "Réparation robinet",
            "Pose lavabo"
        ]
    },
    {
        id: 20,
        name: "Abdoulaye Traoré",
        metier: "Maçon",
        photo: "https://img.icons8.com/color/96/construction-worker.png",
        ville: "Bobo-Dioulasso",
        secteur: "Secteur 21",
        note: 4.9,
        description: "Maçon professionnel avec 10 ans d'expérience.",
        phone: "+226 76 10 45 22",
        catalogue: ["Fondations", "Brique", "Murs", "Dalle béton"]
    },
    {
        id: 21,
        name: "Issaka Zongo",
        metier: "Maçon",
        photo: "https://img.icons8.com/color/96/bricklayer.png",
        ville: "Ouagadougou",
        secteur: "Tanghin",
        note: 4.6,
        description: "Construction murs, maisons, béton armé.",
        phone: "+226 73 41 21 90",
        catalogue: ["Béton armé", "Élévation murs"]
    },
    {
        id: 30,
        name: "Yacouba Kaboré",
        metier: "Mécanicien",
        photo: "https://img.icons8.com/color/96/car-service.png",
        ville: "Ouagadougou",
        secteur: "Nioko II",
        note: 4.9,
        description: "Réparation moteurs, diagnostics électroniques, vidanges.",
        phone: "+226 70 98 54 77",
        catalogue: ["Réparation moteur", "Diagnostique électronique", "Vidange"]
    },
    {
        id: 31,
        name: "Oumar Nikiéma",
        metier: "Mécanicien",
        photo: "https://img.icons8.com/color/96/motorcycle.png",
        ville: "Ouagadougou",
        secteur: "Tampouy",
        note: 4.6,
        description: "Spécialiste motos Jakarta, TVS, Yamaha.",
        phone: "+226 72 10 33 44",
        catalogue: ["Réparation moto", "Changement pièces"]
    },
    {
        id: 40,
        name: "Nassirou Ouattara",
        metier: "Menuisier",
        photo: "https://img.icons8.com/color/96/wood.png",
        ville: "Ouagadougou",
        secteur: "Patte d'Oie",
        note: 4.8,
        description: "Menuisier bois : meubles, portes et placards.",
        phone: "+226 70 22 55 11",
        catalogue: ["Porte bois", "Placard", "Lit bois massif"]
    },
    {
        id: 41,
        name: "Rachidou Bama",
        metier: "Menuisier",
        photo: "https://img.icons8.com/color/96/workbench.png",
        ville: "Ouagadougou",
        secteur: "Karpala",
        note: 4.5,
        description: "Menuiserie métal : portes, fenêtres, grilles.",
        phone: "+226 78 43 11 21",
        catalogue: ["Porte métallique", "Fenêtre métal", "Grille de sécurité"]
    },
    {
        id: 50,
        name: "Mahamadi Dembélé",
        metier: "Soudeur",
        photo: "https://img.icons8.com/color/96/welding-helmet.png",
        ville: "Ouagadougou",
        secteur: "Pagalayiri",
        note: 4.8,
        description: "Soudeur professionnel : portails, charpentes, réparations.",
        phone: "+226 75 33 11 98",
        catalogue: ["Portail", "Porte métallique", "Charpente"]
    },
    {
        id: 51,
        name: "Adama Tapsoba",
        metier: "Soudeur",
        photo: "https://img.icons8.com/color/96/metal.png",
        ville: "Ouagadougou",
        secteur: "Somgandé",
        note: 4.5,
        description: "Fabrication métal et réparation structures.",
        phone: "+226 77 12 55 30",
        catalogue: ["Grille", "Portail", "Escalier métal"]
    },
    {
        id: 60,
        name: "Alassane Ouattara",
        metier: "Technicien Réseaux",
        photo: "https://img.icons8.com/color/96/computer-support.png",
        ville: "Ouagadougou",
        secteur: "Zone du Bois",
        note: 4.9,
        description: "Installation LAN/WAN, routeurs, câblage RJ45.",
        phone: "+226 75 22 11 77",
        catalogue: ["Câblage réseau", "Installation routeur", "Maintenance serveurs"]
    },
    {
        id: 61,
        name: "Boureima Kinda",
        metier: "Technicien Réseaux",
        photo: "https://img.icons8.com/color/96/router.png",
        ville: "Ouagadougou",
        secteur: "Dassasgho",
        note: 4.7,
        description: "Dépannage informatique & installation caméras.",
        phone: "+226 79 44 11 66",
        catalogue: ["Installation caméras", "Configuration WiFi"]
    },
    {
        id: 70,
        name: "Moussa Sawadogo",
        metier: "Chauffeur",
        photo: "https://img.icons8.com/color/96/steering-wheel.png",
        ville: "Ouagadougou",
        secteur: "Karpala",
        note: 4.8,
        description: "Chauffeur pro pour déplacements et longues distances.",
        phone: "+226 70 55 66 77",
        catalogue: ["Mission longue distance", "Transport VIP"]
    },
    {
        id: 71,
        name: "Issoufou Konaté",
        metier: "Chauffeur",
        photo: "https://img.icons8.com/color/96/delivery.png",
        ville: "Ouagadougou",
        secteur: "Zone Industrielle",
        note: 4.6,
        description: "Chauffeur-livreur rapide et fiable.",
        phone: "+226 76 11 44 88",
        catalogue: ["Livraison express", "Transport marchandises"]
    }
];


// Offres d'emploi
const offres = [
    {
        titre: "Recherche Électricien pour installation villa",
        entreprise: "Immo Faso",
        ville: "Ouagadougou",
        type: "Mission",
        description: "Installation électrique complète d’une villa R+1."
    },
    {
        titre: "Plombier pour groupe hôtelier",
        entreprise: "Hôtel Silmandé",
        ville: "Ouagadougou",
        type: "CDI",
        description: "Maintenance journalière du système hydraulique."
    },
    {
        titre: "Technicien Réseaux pour centre informatique",
        entreprise: "Tech BF",
        ville: "Ouagadougou",
        type: "CDD",
        description: "Installation câblage RJ45 + maintenance routeurs."
    }
];

/* ============================================================
   RECHERCHE PRINCIPALE (page d’accueil)
   ============================================================ */
function searchWorker() {
    let input = document.getElementById("search-input").value.toLowerCase();

    if (!input) {
        alert("Entrez un métier + ville + secteur");
        return;
    }

    let results = workers.filter(w =>
        (w.metier.toLowerCase().includes(input) ||
         w.ville.toLowerCase().includes(input) ||
         w.secteur.toLowerCase().includes(input))
    );

    if (results.length === 0) {
        alert("Aucun résultat trouvé !");
        return;
    }

    // Redirection automatique vers la page Réseaux
    window.location.href = "reseaux.html";
}

/* ============================================================
   AFFICHE LA LISTE SUR LA PAGE RESEAUX.HTML
   ============================================================ */
function displayReseaux() {
    const container = document.getElementById("reseaux-list");
    if (!container) return;

    const metierFilter = document.getElementById("filter-metier").value;
    const villeFilter = document.getElementById("filter-ville").value;

    let list = workers.filter(w =>
        (metierFilter === "" || w.metier === metierFilter) &&
        (villeFilter === "" || w.ville === villeFilter)
    );

    container.innerHTML = "";

    list.forEach(w => {
        container.innerHTML += `
            <div class="worker-card">
                <div class="worker-header">
                    <img src="${w.photo}">
                    <div class="worker-info">
                        <h3>${w.name}</h3>
                        <p>${w.metier} — ${w.ville}, ${w.secteur}</p>
                        <span class="tag">⭐ ${w.note}</span>
                    </div>
                </div>
                <p style="margin-top:0.5rem;">${w.description}</p>
                <a href="profil.html?id=${w.id}" class="btn btn-green" style="margin-top:0.8rem;">Voir le profil</a>
            </div>
        `;
    });
}

/* ============================================================
   AFFICHE UN PROFIL SELON L’ID dans profil.html
   ============================================================ */
function loadProfile() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) return;

    const user = workers.find(w => w.id == id);
    if (!user) return;

    document.getElementById("worker-photo").src = user.photo;
    document.getElementById("worker-name").textContent = user.name;
    document.getElementById("worker-metier").textContent = user.metier;
    document.getElementById("worker-note").textContent = "⭐ " + user.note;
    document.getElementById("worker-ville").textContent = user.ville;
    document.getElementById("worker-secteur").textContent = user.secteur;
    document.getElementById("worker-phone").textContent = user.phone;
    document.getElementById("worker-description").textContent = user.description;

    const catalogueContainer = document.getElementById("worker-catalogue");
    user.catalogue.forEach(item => {
        catalogueContainer.innerHTML += `
            <div class="catalog-item">${item}</div>
        `;
    });
}

/* ============================================================
   AFFICHE LES OFFRES DANS offres.html
   ============================================================ */
function displayOffres() {
    const container = document.getElementById("offres-list");
    if (!container) return;

    const ville = document.getElementById("offre-ville").value;
    const type = document.getElementById("offre-type").value;

    let filtered = offres.filter(o =>
        (ville === "" || o.ville === ville) &&
        (type === "" || o.type === type)
    );

    container.innerHTML = "";

    filtered.forEach(o => {
        container.innerHTML += `
            <div class="worker-card">
                <h3>${o.titre}</h3>
                <p><strong>${o.entreprise}</strong> — ${o.ville}</p>
                <span class="tag">${o.type}</span>
                <p style="margin-top:0.5rem;">${o.description}</p>
            </div>
        `;
    });
}

/* ============================================================
   INSCRIPTION SIMPLIFIÉE
   ============================================================ */
function signupUser() {
    let name = document.getElementById("signup-name").value;
    let email = document.getElementById("signup-email").value;
    let pass = document.getElementById("signup-password").value;
    let role = document.getElementById("signup-role").value;

    if (!name || !email || !pass || !role) {
        document.getElementById("signup-message").innerHTML = "Veuillez remplir tous les champs.";
        document.getElementById("signup-message").style.color = "red";
        return;
    }

    document.getElementById("signup-message").innerHTML = "Inscription réussie ! (Simulation)";
    document.getElementById("signup-message").style.color = "green";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
}

/* ============================================================
   CONNEXION SIMPLIFIÉE
   ============================================================ */
function loginUser() {
    let email = document.getElementById("login-email").value;
    let pass = document.getElementById("login-password").value;

    if (!email || !pass) {
        document.getElementById("login-message").innerHTML = "Champs manquants.";
        document.getElementById("login-message").style.color = "red";
        return;
    }

    document.getElementById("login-message").innerHTML = "Connexion réussie ! (Simulation)";
    document.getElementById("login-message").style.color = "green";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
}

/* ============================================================
   ÉVÉNEMENTS AUTOMATIQUES SELON LA PAGE
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    
    // Page Réseaux
    if (document.getElementById("reseaux-list")) {
        displayReseaux();

        document.getElementById("filter-metier").onchange = displayReseaux;
        document.getElementById("filter-ville").onchange = displayReseaux;
    }

    // Page Profil
    if (window.location.pathname.includes("profil.html")) {
        loadProfile();
    }

    // Page Offres
    if (document.getElementById("offres-list")) {
        displayOffres();
        document.getElementById("offre-ville").onchange = displayOffres;
        document.getElementById("offre-type").onchange = displayOffres;
    }

});
