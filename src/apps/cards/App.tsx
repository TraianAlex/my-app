import React, {
  useRef,
  useState,
  useCallback,
  useEffect,
  lazy,
  Suspense,
} from 'react';
import './App.scss';
import useComponentSize from '@rehooks/component-size';
import { v4 as uuid } from 'uuid';
import { useLocalStorageState } from '../../common/utils/use-local-stotage';
import { BoardCard, Card } from './Card';
import { AddButton } from './AddButton';
import { Summary } from './Summary';
import { useConfirmDelete } from '../../common/components/ConfirmDelete';

const AddModal = lazy(() => import('./AddModal'));

const ModalLoader = () => (
  <div className="Modal-Loader" role="status">
    Loading
  </div>
);

const App = () => {
  const confirmDelete = useConfirmDelete();
  const [cards, setCards] = useLocalStorageState<Record<string, BoardCard>>(
    'cards',
    {},
  );
  const [dragCardInfo, setDragCardInfo] = useState<{
    card: BoardCard;
    dragOffset: { x: number; y: number };
  } | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const boardSize = useComponentSize(boardRef);
  const { height, width } = boardSize;

  const clampPosition = (left: number, top: number) => {
    const minTop = width < 700 ? 290 : 8;
    const maxLeft = Math.max(8, width - 268);
    const maxTop = Math.max(minTop, height - 96);
    return {
      left: Math.min(Math.max(left, 8), maxLeft),
      top: Math.min(Math.max(top, minTop), maxTop),
    };
  };

  useEffect(() => {
    if (!width || !height) {
      return;
    }
    let changed = false;
    const nextCards = { ...cards };
    Object.values(cards).forEach((card) => {
      const position = clampPosition(card.position.left, card.position.top);
      if (
        position.left !== card.position.left ||
        position.top !== card.position.top
      ) {
        changed = true;
        nextCards[card.id] = { ...card, position };
      }
    });
    if (changed) {
      setCards(nextCards);
    }
  }, [width, height]);

  const updateCardsOnMouseMove = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!dragCardInfo || !boardRef.current) {
      return;
    }
    const { card, dragOffset } = dragCardInfo;
    const board = boardRef.current.getBoundingClientRect();

    setCards({
      ...cards,
      [card.id]: {
        ...card,
        position: clampPosition(
          ev.clientX - board.left - dragOffset.x,
          ev.clientY - board.top - dragOffset.y,
        ),
      },
    });
  };

  const showDialog = useCallback(() => setIsAddOpen(true), []);

  const addCard = (label: string) => {
    const id = uuid();

    return setCards({
      ...cards,
      [id]: {
        id,
        label,
        position: {
          left: width * 0.5,
          top: height * 0.5,
        },
      },
    });
  };

  const handleDelete = async (card: BoardCard) => {
    const confirmed = await confirmDelete('Delete this card?');
    if (!confirmed) {
      return;
    }
    const nextCards = { ...cards };
    delete nextCards[card.id];
    setCards(nextCards);
  };

  const cardEls = Object.values(cards).map((card) => (
    <Card
      card={card}
      key={card.id}
      onDragStart={dragOffset => setDragCardInfo({ card, dragOffset })}
      onDragEnd={() => setDragCardInfo(null)}
      onDoubleClick={() => handleDelete(card)}
    />
  ));

  return (
    <div
      className="App-card"
      ref={boardRef}
      onMouseMove={updateCardsOnMouseMove}
      onMouseUp={() => setDragCardInfo(null)}
    >
      <div className="card-board-intro">
        <p className="card-board-kicker">Home board</p>
        <h1>Cards</h1>
        <p>Drag a card to move it. Double-click a card to delete it.</p>
      </div>
      {Object.keys(cards).length === 0 && (
        <div className="card-empty">
          <strong>No cards yet</strong>
          <span>Add one, then drag it anywhere on the board.</span>
        </div>
      )}
      {cardEls}
      <Summary cards={cards} />
      <AddButton onClick={showDialog} />
      {isAddOpen && (
        <Suspense fallback={<ModalLoader />}>
          <AddModal
            isOpen={isAddOpen}
            onClose={() => setIsAddOpen(false)}
            onAdd={cardText => addCard(cardText)}
          />
        </Suspense>
      )}
    </div>
  );
};

export default App;
