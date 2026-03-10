import Card from "./Card"
import Banner from "./Banner"
import './Principal.css'
function Principal() {
    const servicesData = [
        {
            id: 1,
            title: "HTML5 & CSS3",
            description: "Estruturação semântica e estilização responsiva, focando em acessibilidade e layouts modernos com Flexbox e Grid."
        },
        {
            id: 2,
            title: "JavaScript",
            description: "Manipulação do DOM, consumo de APIs e lógica de programação para criar interatividade e dinamismo."
        },
        {
            id: 3,
            title: "Git & GitHub",
            description: "Controle de versão profissional, gestão de branches e colaboração via Pull Requests."
        },
        {
            id: 4,
            title: "Docker",
            description: "Criação de ambientes de desenvolvimento isolados e containerização de aplicações, garantindo que o projeto rode em qualquer máquina."
        },
    ];
    return (
        <main>
            <section id="home" className="banner">
                <Banner />
            </section>

            <section id="aboutme" className="cards-section">
                <h2>Minhas Especialidades</h2>
                <div id="cards-container" className="cards-grid">
                    {servicesData.map((service) => (
                        <Card
                            key={service.id}
                            title={service.title}
                            description={service.description}
                        />
                    ))}
                </div>
            </section>
        </main>
    )
}

export default Principal;