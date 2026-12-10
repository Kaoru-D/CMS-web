import { createClient } from 'contentful';
import { useState, useEffect } from 'react';

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  environment: import.meta.env.VITE_CONTENTFUL_ENVIRONMENT_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_KEY,
});

export const useFetchProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    const fetchProjects = async () => {
      try {
        const response = await client.getEntries({content_type: 'projectCms'});
        const projectsData = response.items.map((item) => {
          const { titulo, url, imagenes } = item.fields;
          const id = item.sys.id;
          const img = imagenes?.fields?.file?.url;
          return { id, titulo, url, img };
        });
        setProjects(projectsData);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    useEffect(() => {
      void fetchProjects();
    }, []);
    return { loading, projects };
};