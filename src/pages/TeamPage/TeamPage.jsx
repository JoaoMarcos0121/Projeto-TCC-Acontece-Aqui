import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./TeamPage.module.css";
import ParallaxSection from "../../components/ParallaxSection/ParallaxSection";
import MemberCard from "../../components/MemberCard/MemberCard";
import Button from "../../components/Button/Button";

// dados do teamdata
import { teamMembersData } from "./teamData";

// Logo da equipe
import logotech from "../../assets/images/logoteste4.png";

const TeamPage = () => {
  // Estado com a lista de membros e carregamento
  const [teamMembers, setTeamMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Ref pra rolar suave ate a secao da equipe
  const teamSectionRef = useRef(null);

  // Funcao pra rolar ata a equipe quando clicar no botao
  const handleScrollToTeam = () => {
    teamSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Simula busca de dados
  useEffect(() => {
    const fetchTeamData = () => {
      setTimeout(() => {
        setTeamMembers(teamMembersData);
        setIsLoading(false);
      }, 1000); // delay pra parecer requisicao
    };

    fetchTeamData();
  }, []); // roda so uma vez quando a pagina carrega

  return (
    <div>
      {/* Section principal */}
      <ParallaxSection imageUrl="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920">
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Nosso Propósito</h1>
          <p className={styles.heroSubtitle}>
            Acreditamos no poder dos encontros e na força da comunidade. Nossa
            plataforma visa ser a ponte que conecta organizadores e
            participantes.
          </p>
          <Button variant="secondary" onClick={handleScrollToTeam}>
            Conheça a Equipe
          </Button>
        </div>
      </ParallaxSection>

      {/* Section Sobre*/}
      <section className={styles.aboutSection}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.logoContainer}>
              <img
                src={logotech}
                alt="Logo da equipe TechNyx"
                className={styles.aboutLogo}
              />
            </div>

            <div className={styles.textContent}>
              <h2>Fortalecendo a comunidade, um evento de cada vez.</h2>
              <p>
                Somos a <span className={styles.etec}>TechNyx</span>, um grupo
                de estudantes com a missão de melhorar a divulgação de eventos
                locais, dando visibilidade pros organizadores e rolês da região.
              </p>

              <h3>Foco na Comunidade Local</h3>
              <p>
                Acreditamos que nosso sucesso está diretamente ligado ao sucesso
                dos pequenos empreendedores, comércios e artistas da região.
              </p>

              <h3>Inovação Intuitiva</h3>
              <p>
                Usamos a tecnologia para criar ferramentas poderosas que são,
                acima de tudo, fáceis e acessíveis para qualquer pessoa usar,
                desde o usuário comum até o colaborador com pouca experiência.
              </p>

              <h3>Paixão pela Descoberta</h3>
              <p>
                Nosso propósito central é facilitar o acesso à informação,
                permitindo que as pessoas "quebrem a rotina" e encontrem novas
                experiências e momentos de lazer.
              </p>

              <h3>Segurança e Confiabilidade</h3>
              <p>
                Temos um compromisso com a proteção dos dados dos nossos
                usuários e com a verificação de eventos, construindo uma
                plataforma segura para evitar eventos falsos e garantir a
                confiança de todos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Equipe */}
      <section ref={teamSectionRef} className={styles.teamSection}>
        <div className="container">
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Conheça a Equipe</h2>
            <p className={styles.sectionSubtitle}>
              Estudantes da{" "}
              <span className={styles.etec}>Etec de Itanhaém </span>
              unidos para fortalecer a comunidade, evento por evento.
            </p>

            <div className={styles.contactButtonContainer}>
              <Link to="/contato">
                <Button variant="secondary">Entre em Contato</Button>
              </Link>
            </div>
          </header>

          {/* “Carregando...” vou tirar depois isso */}
          {/* No final nao tirei kk */}
          {isLoading && <p>Carregando time...</p>}

          <div className={styles.teamGrid}>
            {teamMembers.map((member) => (
              <MemberCard key={member.id} {...member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamPage;
