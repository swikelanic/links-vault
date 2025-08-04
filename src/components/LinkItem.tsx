import React from "react";
import { LinkItem } from "../types";

type Props = {
  link: LinkItem;
  onEdit: () => void;
  onDelete: () => void;
};

const LinkItemComponent: React.FC<Props> = ({ link, onEdit, onDelete }) => {
  return (
    <div className="link-item">
      <h3>{link.title}</h3>
      <a href={link.url} target="_blank" rel="noopener noreferrer">{link.url}</a>
      <p>{link.description}</p>
      {link.tags && link.tags.length > 0 && (
        <p className="tags">Tags: {link.tags.join(", ")}</p>
      )}
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
};

export default LinkItemComponent;
