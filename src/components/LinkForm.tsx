import React, { useState, useEffect } from "react";
import { LinkItem } from "../types";

type Props = {
  onSave: (link: LinkItem) => void;
  editingLink?: LinkItem;
  cancelEdit: () => void;
};

const LinkForm: React.FC<Props> = ({ onSave, editingLink, cancelEdit }) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editingLink) {
      setTitle(editingLink.title);
      setUrl(editingLink.url);
      setDescription(editingLink.description);
      setTags(editingLink.tags ? editingLink.tags.join(", ") : "");
    } else {
      setTitle("");
      setUrl("");
      setDescription("");
      setTags("");
    }
  }, [editingLink]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) {
      alert("Title and URL are required");
      return;
    }
    const newLink: LinkItem = {
      id: editingLink ? editingLink.id : Date.now().toString(),
      title,
      url,
      description,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
    };
    onSave(newLink);
    setTitle("");
    setUrl("");
    setDescription("");
    setTags("");
  };

  return (
    <form onSubmit={handleSubmit} className="link-form">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <input
        type="url"
        placeholder="URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={e => setTags(e.target.value)}
      />
      <button type="submit">{editingLink ? "Update Link" : "Add Link"}</button>
      {editingLink && <button type="button" onClick={cancelEdit}>Cancel</button>}
    </form>
  );
};

export default LinkForm;
