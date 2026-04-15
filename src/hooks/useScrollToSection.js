

const useScrollToSection = () => {
    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        section?.scrollIntoView({ behavior: 'smooth'});
        window.history.pushState(null, "", `#${id}`);
    }

    return scrollToSection;
}

export default useScrollToSection;