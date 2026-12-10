import React from 'react'
import { useFetchProjects } from './fetchProjects';

const Projects = () => {
  const { loading, projects } = useFetchProjects();

  if (loading) {
    return <section className='projects'>
      <h2>
        Loading...
      </h2>
    </section>;
  }

  return (
    <section className='projects'>
      <div className='title'>
        <h2>Proyectos</h2>
        <div className="title-underline"></div>
      </div>
      <div className="projects-center">
        {projects.map((project) => {
          const { id, titulo, url, img } = project;
          return (
            <a key={id} href={url} target="_blank" rel="noreferrer" className="project">
              <img src={img} alt={titulo} className="img" />
                <h5>{titulo}</h5>
                <div className="btn">
                  Ver proyecto
                </div>              
            </a>
          );
        })}
      </div>
    </section>
  )
}

export default Projects