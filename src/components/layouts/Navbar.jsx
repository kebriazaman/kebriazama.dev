

const Navbar = () => {

    const navItems = [
        { name: "Home", id: "hero" },
        { name: "About", id: "about" },
        { name: "Experience", id: "experience"},
        { name: "Projects", id: "projects" },
        { name: "Skills", id: "skills" },
        { name: "Contact", id: "contact" },
    ];

    const handleScroll = (id) => {
        const section = document.getElementById(id);
        section?.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${id}`);
    };

    return (
        <>
            <nav className="flex justify-between p-4 shadow">
                   <h1 className="font-bold">Kebria</h1>
                    <ul className="flex gap-6">
                        {navItems.map((item) => (
                            <li key={item.id}
                                onClick={() => handleScroll(item.id)}
                                className="cursor-pointer hover:text-blue-500 transition"
                                >
                                {item.name}
                            </li>
                        ))}
                    </ul>


            </nav>
        </>
    );
}

export default Navbar;