const menuContainer = document.getElementById("menuContainer");

function createMenu(data) {

    const ul = document.createElement("ul");
    ul.className = "list-unstyled m-0";

    data.forEach(item => {

        const li = document.createElement("li");

        // =========================================
        // MENU PUNYA SUBMENU
        // =========================================

        if (item.children) {

            const a = document.createElement("a");

            a.href = "#";
            a.className = "menu-link";

            a.innerHTML = `
                <i class="${item.icon || 'bi bi-folder'}"></i>
                <span>${item.title}</span>
                <i class="bi bi-chevron-right arrow ms-auto"></i>
            `;

            li.appendChild(a);

            const submenu = document.createElement("div");
            submenu.className = "submenu";

            // Panggil createMenu secara rekursif
            submenu.appendChild(createMenu(item.children));

            li.appendChild(submenu);

            a.onclick = function (e) {

                e.preventDefault();

                submenu.classList.toggle("show");
                a.classList.toggle("active");

            };

        }

        // =========================================
        // MENU BIASA
        // =========================================

        else {

            const a = document.createElement("a");

            a.className = "menu-link";

            a.innerHTML = `
                <i class="${item.icon || 'bi bi-dot'}"></i>
                <span>${item.title}</span>
            `;

            // =====================================
            // LINK EXTERNAL
            // =====================================

            if (item.type === "link") {

                a.href = item.url;

                a.target = "_blank";

                a.rel = "noopener noreferrer";

            }

            // =====================================
            // PAGE INTERNAL
            // =====================================

            else {

                a.href = "#";

            }

            a.onclick = function (e) {

                // Kalau link Google Sheet / Drive
                // biarkan browser membuka link
                if (item.type === "link") {
                    return;
                }

                e.preventDefault();

                document
                    .querySelectorAll(".menu-link")
                    .forEach(x => x.classList.remove("selected"));

                a.classList.add("selected");

                // ================================
                // DASHBOARD
                // ================================

                if (item.type === "page") {

                    if (item.page === "dashboard") {

                        loadDashboard();

                    }

                    // ================================
                    // DATA PEGAWAI
                    // ================================

                    else if (item.page === "pegawai") {

                        loadPegawai();

                    }

                    // ================================
                   // TANDA TERIMA SURAT
                  // ================================

                  else if (item.page === "surat") {

                  loadSurat();

                  }


                }

            };

            li.appendChild(a);

        }

        ul.appendChild(li);

    });

    return ul;
}


// ============================================
// RENDER MENU
// ============================================

if (menuContainer) {

    menuContainer.innerHTML = "";

    menuContainer.appendChild(createMenu(menuData));

}