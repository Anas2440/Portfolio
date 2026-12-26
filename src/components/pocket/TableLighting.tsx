// Coordinates describe highlights on the two flattened production illustrations.
const wide = {
  phone: 'M281 637 Q274 647 280 655 L332 669 Q343 671 350 654 L389 560 L364 550Z',
  room: 'M522 497 L647 551 L828 518 L895 528 L814 582 L663 608 L523 563Z',
  notebook: 'M498 694 Q522 721 543 774 Q552 817 580 855',
  paddle: 'M693 732 Q737 676 808 687 Q861 692 842 729 Q826 763 770 767 Q708 760 693 732Z',
};

const portrait = {
  phone: 'M138 494 L222 496 L174 614 Q170 627 150 628 L77 620Z',
  room: 'M322 573 L478 531 L578 549 L693 546 L847 580 L925 615 L731 639 L457 625Z',
  notebook: 'M315 673 Q362 692 388 725 Q417 764 468 796',
  paddle: 'M577 687 Q607 650 671 653 Q756 647 794 678 Q834 706 786 720 Q669 731 599 707Z',
};

export default function TableLighting() {
  return (
    <div className="table-lighting" aria-hidden="true">
      {[wide, portrait].map((art, index) => (
        <svg key={index} className={index ? 'light-portrait' : 'light-wide'} viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
          <path className="light-phone" d={art.phone} />
          <path className="light-room" d={art.room} />
          <path className="light-notebook" d={art.notebook} vectorEffect="non-scaling-stroke" />
          <path className="light-paddle" d={art.paddle} vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  );
}
