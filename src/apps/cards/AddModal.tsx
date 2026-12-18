import React from 'react';
import Modal from 'react-modal';
import { toast } from 'react-toastify';
import { useSetState } from 'common/hooks/useSetState';

Modal.setAppElement('#root');

type AddModalProps = {
  isOpen: boolean;
  onAdd: (cardText: string) => void;
  onClose: (value?: boolean) => void;
};

export default function AddModal({ isOpen, onAdd, onClose }: AddModalProps) {
  const [{ cardText, isDone }, setState] = useSetState({
    cardText: '',
    isDone: false,
  });

  const handleClickAdd = () => {
    if (!cardText || cardText.length > 300) {
      toast('Max 300 chars!');
      return;
    }
    onAdd(cardText);
    setState({ isDone: true });
  };

  if (isDone) {
    setTimeout(() => onClose(false), 2000);
  }

  return (
    <Modal
      isOpen={isOpen}
      className="card-modal"
      overlayClassName="card-modal-overlay"
      contentLabel="Add a new card"
    >
      {isDone && (
        <div>
          <h2>
            Done{' '}
            <span role="img" aria-label="check">
              ✅
            </span>
          </h2>
          <div className="card-modal-actions">
            <button
              type="button"
              className="card-modal-primary"
              onClick={() => onClose()}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {!isDone && (
        <>
          <h4>Add a new card</h4>
          <label htmlFor="card-text">Card text</label>
          <input
            id="card-text"
            type="text"
            value={cardText}
            onChange={(ev) => setState({ cardText: ev.target.value })}
          />
          <div className="card-modal-actions">
            <button
              type="button"
              className="card-modal-secondary"
              onClick={() => onClose()}
            >
              Cancel
            </button>
            <button
              type="button"
              className="card-modal-primary"
              onClick={handleClickAdd}
            >
              Add
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
