const menuContainer = document.getElementById("menuContainer");

function createMenu(data) {

    const ul = document.createElement("ul");
    ul.className = "list-unstyled m-0";

    data.forEach(item => {

        const li = document.createElement("li");

        //---------------------------------------
        // MENU PUNYA SUBMENU
        //---------------------------------------

        if(item.children){

            const a = document.createElement("a");

            a.href="#";

            a.className="menu-link";

            a.innerHTML=`

                <i class="${item.icon}"></i>

                <span>${item.title}</span>

                <i class="bi bi-chevron-right arrow ms-auto"></i>

            `;

            li.appendChild(a);

            const submenu=document.createElement("div");

            submenu.className="submenu";

            submenu.appendChild(createMenu(item.children));

            li.appendChild(submenu);

            a.onclick=function(e){

                e.preventDefault();

                submenu.classList.toggle("show");

                a.classList.toggle("active");

            }

        }
        

        //---------------------------------------
        // MENU BIASA
        //---------------------------------------

        else{

            const a=document.createElement("a");

            a.className="menu-link";

            a.innerHTML=`

                <i class="${item.icon || 'bi bi-dot'}"></i>

                <span>${item.title}</span>

            `;

            if(item.type=="link"){

                a.href=item.url;

                a.target="_blank";

            }

            else{

                a.href="#";

            }

            a.onclick=function(){

                document
                .querySelectorAll(".menu-link")
                .forEach(x=>x.classList.remove("selected"));

                a.classList.add("selected");

            }

            li.appendChild(a);

        }

        ul.appendChild(li);

    });

    return ul;

}

menuContainer.appendChild(createMenu(menuData));