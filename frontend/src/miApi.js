export const Pages =
[
    {
        id: 1,
        section_name: "Procesos",
        section_desc: "Seccion de procesos",
        section_url: "/process",
        allowed: "[seguridad]"
    },
    {
        id: 2,
        section_name: "Catalogo",
        section_desc: "Seccion de catalogo",
        section_url: "/catalog",
        allowed: "*"
    },
    {
        id: 3,
        section_name: "Usuarios",
        section_desc: "Seccion de usuarios",
        section_url: "/user",
        allowed: ["gestor de usuarios"]
    },
    {
        id: 4,
        section_name: "Historial",
        section_desc: "Cambios recientes",
        section_url: "/history",
        allowed: ["gestor de usuarios", "seguridad", "marketing"]
    }
]