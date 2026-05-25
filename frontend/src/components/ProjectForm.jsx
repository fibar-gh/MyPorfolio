import { useEffect, useState } from 'react';
import '../styles/ProjectForm.css';

const emptyForm = {
  title: '',
  description: '',
  technologies: '',
  githubLink: '',
  liveLink: '',
  image: '',
  featured: false
};

function ProjectForm({ selectedProject, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (selectedProject) {
      setForm({
        ...selectedProject,
        technologies: (selectedProject.technologies || []).join(', ')
      });
    } else {
      setForm(emptyForm);
    }
  }, [selectedProject]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImage = e => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 800000) {
      alert('Please choose an image smaller than 800KB for database storage.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setForm(prev => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const submit = e => {
    e.preventDefault();
    const payload = {
      ...form,
      technologies: form.technologies.split(',').map(item => item.trim()).filter(Boolean)
    };
    onSubmit(payload);
  };

  return (
    <form className="project-form glass" onSubmit={submit}>
      <h2>{selectedProject ? 'Edit Project' : 'Add New Project'}</h2>
      <div className="form-grid">
        <label>Title<input required name="title" value={form.title} onChange={handleChange} /></label>
        <label>Technologies<input required name="technologies" value={form.technologies} onChange={handleChange} placeholder="React, Node, MongoDB" /></label>
      </div>
      <label>Description<textarea required name="description" value={form.description} onChange={handleChange} rows="4" /></label>
      <div className="form-grid">
        <label>GitHub Link<input name="githubLink" value={form.githubLink} onChange={handleChange} /></label>
        <label>Live Demo Link<input name="liveLink" value={form.liveLink} onChange={handleChange} /></label>
      </div>
      <label>Upload Project Image<input type="file" accept="image/*" onChange={handleImage} /></label>
      {form.image && <img className="preview-img" src={form.image} alt="Preview" />}
      <label className="checkbox"><input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} /> Featured project</label>
      <div className="form-actions">
        <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Project'}</button>
        {selectedProject && <button className="btn ghost" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default ProjectForm;
