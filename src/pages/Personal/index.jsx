import React from 'react';
import styles from './styles.module.css';
import { AboutSection } from '../../components/AboutSection';

export const Personal = () => {
  return (
    <AboutSection className={styles.personal} id="personal">

      <h2>Me conheça:</h2>

      <div className={styles.card}>
        <h3>Minha especialidade:</h3>
        <p>Tenho maior experiência com desenvolvimento de interfaces front-end mas quis explorar também a pesquisa científica.</p>
      </div>

      <div className={styles.card}>
        <h3>Fora das telas:</h3>
        <p>você pode me encontrar lendo um livro, ouvindo alguma música ou cuidando das minhas plantas.</p>
      </div>
    </AboutSection>
  );
}