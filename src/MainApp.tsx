import React, { useState, useEffect } from "react";
import "./App.css"; // Import CSS for styling
import { LinkItem } from "./types";
import LinkForm from "./components/LinkForm";
import LinkList from "./components/LinkList";
import SearchBar from "./components/SearchBar";

const MainApp: React.FC = () => {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingLink, setEditingLink] = useState<LinkItem | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("links");
    if (stored) setLinks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("links", JSON.stringify(links));
  }, [links]);

  const saveLink = (link: LinkItem) => {
    if (editingLink) {
      setLinks(prev =>
        prev.map(l => (l.id === link.id ? link : l))
      );
      setEditingLink(null);
    } else {
      setLinks(prev => [...prev, { ...link, id: Date.now().toString() }]);
    }
  };

  const deleteLink = (id: string) => {
    if (window.confirm("Are you sure you want to delete this link?")) {
      setLinks(prev => prev.filter(link => link.id !== id));
    }
  };

  const filteredLinks = links.filter(link =>
    [link.title, link.description, link.url, (link.tags || []).join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Links Vault</h1>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <LinkForm
        onSave={saveLink}
        editingLink={editingLink ?? undefined}
        cancelEdit={() => setEditingLink(null)}
      />
      <LinkList links={filteredLinks} onEdit={setEditingLink} onDelete={deleteLink} />
    </div>
  );
};

export default MainApp;
