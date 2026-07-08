import React from 'react';
import './Page.css';


function CollaborationPage() {
  return (
    <div className="collab-container">
      {/* Barre latérale / Sidebar */}
      <aside className="collab-sidebar">
        <div className="sidebar-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m12 16-4-4h8Z"/></svg>
          <span>CoSphere</span>
        </div>
        <nav className="sidebar-menu">
          <a href="#dashboard" className="menu-item active">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>
            Tableau de bord
          </a>
          <a href="#projects" className="menu-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
            Projets
          </a>
          <a href="#chat" className="menu-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Discussions
          </a>
          <a href="#team" className="menu-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Équipe
          </a>
        </nav>
      </aside>

      {/* Contenu Principal */}
      <main className="collab-main">
        {/* Header */}
        <header className="main-header">
          <div className="header-title">
            <h1>Espace de travail principal</h1>
            <p className="subtitle">Bienvenue dans votre centre de collaboration.</p>
          </div>
          <div className="header-actions">
            <button className="btn-primary">
              <span>+ Nouveau projet</span>
            </button>
            <div className="user-avatar" title="Mon Profil">M</div>
          </div>
        </header>

        {/* Section Statistiques / Grille rapide */}
        <section className="stats-grid">
          <div className="stat-card">
            <h3>Projets Actifs</h3>
            <div className="stat-value">12</div>
          </div>
          <div className="stat-card">
            <h3>Tâches assignées</h3>
            <div className="stat-value">5</div>
          </div>
          <div className="stat-card">
            <h3>Membres en ligne</h3>
            <div className="stat-value">8</div>
          </div>
        </section>

        {/* Section Flux d'activité et projets récents */}
        <section className="content-layout">
          <div className="card projects-list">
            <h2>Projets récents</h2>
            <div className="project-row">
              <div className="project-info">
                <span className="project-icon bg-blue"></span>
                <div>
                  <h4>Refonte de l'API REST</h4>
                  <p>Mis à jour il y a 10 min</p>
                </div>
              </div>
              <span className="badge badge-progress">En cours</span>
            </div>
            <div className="project-row">
              <div className="project-info">
                <span className="project-icon bg-purple"></span>
                <div>
                  <h4>Maquettes Figma de l'application mobile</h4>
                  <p>Mis à jour hier</p>
                </div>
              </div>
              <span className="badge badge-review">En révision</span>
            </div>
            <div className="project-row">
              <div className="project-info">
                <span className="project-icon bg-green"></span>
                <div>
                  <h4>Déploiement de la base de données</h4>
                  <p>Terminé la semaine dernière</p>
                </div>
              </div>
              <span className="badge badge-done">Terminé</span>
            </div>
          </div>

          <div className="card activity-feed">
            <h2>Fil d'actualité</h2>
            <div className="activity-item">
              <div className="activity-avatar">A</div>
              <div className="activity-text">
                <p><strong>Antsa</strong> a poussé une nouvelle branche sur le dépôt.</p>
                <span className="activity-time">Il y a 5 min</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-avatar">F</div>
              <div className="activity-text">
                <p><strong>Felana</strong> a commenté sur le ticket <em>#404 Notification Bug</em>.</p>
                <span className="activity-time">Il y a 1 heure</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
export default CollaborationPage