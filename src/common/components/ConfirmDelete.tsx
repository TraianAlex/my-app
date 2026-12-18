import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';
import Modal from 'react-modal';
import './ConfirmDelete.css';

if (typeof document !== 'undefined') {
  let appElement = document.getElementById('root');
  if (!appElement) {
    appElement = document.createElement('div');
    appElement.id = 'root';
    document.body.appendChild(appElement);
  }
  Modal.setAppElement(appElement);
}

type ConfirmDeleteFn = (message: string) => Promise<boolean>;

const ConfirmDeleteContext = createContext<ConfirmDeleteFn | null>(null);

export const ConfirmDeleteProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [message, setMessage] = useState<string | null>(null);
  const resolverRef = useRef<((confirmed: boolean) => void) | null>(null);

  const close = (confirmed: boolean) => {
    resolverRef.current?.(confirmed);
    resolverRef.current = null;
    setMessage(null);
  };

  const confirmDelete = useCallback((nextMessage: string) => {
    return new Promise<boolean>((resolve) => {
      resolverRef.current?.(false);
      resolverRef.current = resolve;
      setMessage(nextMessage);
    });
  }, []);

  return (
    <ConfirmDeleteContext.Provider value={confirmDelete}>
      {children}
      <Modal
        isOpen={message != null}
        onRequestClose={() => close(false)}
        contentLabel="Confirm deletion"
        className="confirm-delete-dialog"
        overlayClassName="confirm-delete-overlay"
      >
        <h4>Confirm deletion</h4>
        <p>{message}</p>
        <div className="confirm-delete-actions">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => close(true)}
          >
            Yes
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => close(false)}
          >
            No
          </button>
        </div>
      </Modal>
    </ConfirmDeleteContext.Provider>
  );
};

export const useConfirmDelete = () => {
  const confirmDelete = useContext(ConfirmDeleteContext);
  if (!confirmDelete) {
    throw new Error(
      'useConfirmDelete must be used within a ConfirmDeleteProvider',
    );
  }
  return confirmDelete;
};
