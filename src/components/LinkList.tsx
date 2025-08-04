import React from "react";
import { LinkItem } from "../types";
import LinkItemComponent from "./LinkItem";

type Props = {
  links: LinkItem[];
  onEdit: (link: LinkItem) => void;
  onDelete: (id: string) => void;
};

const LinkList: React.FC<Props> = ({ links, onEdit, onDelete }) => {
  if (links.length === 0) return <p>No links found.</p>;

  return (
    <ul className="link-list">
      {links.map(link => (
        <li key={link.id}>
          <LinkItemComponent
            link={link}
            onEdit={() => onEdit(link)}
            onDelete={() => onDelete(link.id)}
          />
        </li>
      ))}
    </ul>
  );
};

export default LinkList;
