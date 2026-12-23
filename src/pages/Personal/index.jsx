import React from 'react';
import styles from './styles.module.css';
import { AboutSection } from '../../components/AboutSection';

export const Personal = () => {
  return (
    <AboutSection className={styles.personal} id="personal">

      <h2>Me conheça:</h2>

      <div className={styles.card}>
        <h3>Minhas experiências:</h3>
        <p>Possuo um perfil amplo, devido às experiências adiquiridas ao longo de diversos projetos na gradução. 
            No desenvolvimento front-end, tenho habilidades com HTML, CSS, Javascript e React.js. Na pesquisa, 
            conduzo análises de dados e atuo em Biologia Computacional, na qual venho me aprimorando com os 
            conhecimentos de Machine Learning com Python e bibliotecas para processar dados genômicos. </p>
      </div>

      <div className={styles.card}>
        <h3>Fora das telas:</h3>
        <p>Você pode me encontrar lendo um livro, ouvindo alguma música ou cuidando das minhas plantas.</p>
      </div>
    </AboutSection>
  );
}