import { JsonText } from "../../components/JsonText";
import type { FilterInput, GroupRow } from "../../ipc/types";

interface Props {
  row: GroupRow;
  /** Its number among all groups, counted from 1. */
  number: number;
  total: number;
  /** The group in words, for the way back to it. */
  words: string;
  onShowDocuments: (filter: FilterInput, group: string) => void;
}

/**
 * A group of the Groups view as one object, as trunkdb counted it. It is
 * no stored document: shown only, nothing to edit or save.
 */
export function GroupDetail({ row, number, total, words, onShowDocuments }: Props) {
  return (
    <aside className="side-page" aria-label="Group">
      <header className="detail-header">
        <div className="detail-title">
          <h3>Group</h3>
          <p className="muted">
            {number} of {total} · counted, not stored
          </p>
        </div>
        {/* A disabled button shows no tooltip of its own in every
            browser: the reason is on its wrapper too. */}
        <span title={row.no_documents ?? undefined}>
          <button
            type="button"
            disabled={row.documents === null}
            title={row.no_documents ?? "List the documents of this group"}
            aria-description={row.no_documents ?? undefined}
            onClick={() => row.documents !== null && onShowDocuments(row.documents, words)}
          >
            Show documents
          </button>
        </span>
      </header>
      <div className="group-detail">
        <JsonText text={row.json} />
      </div>
    </aside>
  );
}
