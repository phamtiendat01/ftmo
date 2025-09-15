import React, { useState } from 'react';
import ClosedTradeItem from './ClosedTradeItem';
const PAGE_SIZE = 20;

export default function PaginatedJournalClosedTradesTable({
  listData = {} as any,
  sortBy = '',
  searchTradingJounal = '',
}) {
  const [visibleRows, setVisibleRows] = useState(PAGE_SIZE);

  // Filter and sort logic (same as your code)
  const filteredSortedData = listData?.journal_closed_trades
    ?.sort((a: any, b: any) => {
      if (sortBy === 'close_time_desc') {
        return new Date(b.opentime).getTime() - new Date(a.opentime).getTime();
      } else if (sortBy === 'close_time_asc') {
        return new Date(a.opentime).getTime() - new Date(b.opentime).getTime();
      }
      return 0;
    })
    ?.filter((item: any) =>
      item.symbol?.toLowerCase().includes(searchTradingJounal.toLowerCase()) ||
      (Array.isArray(item.tags) &&
        item.tags.some((tag: any) =>
          tag?.toLowerCase().includes(searchTradingJounal.toLowerCase())
        )) ||
      item.history_id?.toLowerCase().includes(searchTradingJounal.toLowerCase())
    );

  // Paginate the data
  const dataToShow = filteredSortedData?.slice(0, visibleRows);

  // Check if there are more items to load
  const hasMore = filteredSortedData?.length > visibleRows;

  // "Xem thêm" handler
  const handleLoadMore = () => {
    setVisibleRows((prev) => prev + PAGE_SIZE);
  };

  return (
    <>
      <table className="_table_11ccc_13">
        <thead>
          <tr>
            <th colSpan={1} style={{ width: '160px', minWidth: '160px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Close Time</div>
            </th>
            <th colSpan={1} style={{ width: '140px', minWidth: '120px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Symbol</div>
            </th>
            <th colSpan={1} style={{ width: '100px', minWidth: '90px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Side</div>
            </th>
            <th colSpan={1} style={{ width: '100px', minWidth: '90px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Volume</div>
            </th>
            <th colSpan={1} style={{ width: '140px', minWidth: '120px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Net Profit</div>
            </th>
            {/* <th colSpan={1} style={{ width: '120px', minWidth: '100px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Commission</div>
            </th>
            <th colSpan={1} style={{ width: '120px', minWidth: '100px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Swap</div>
            </th> */}
            <th colSpan={1} style={{ width: '140px', minWidth: '120px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Gross Profit</div>
            </th>
            <th colSpan={1} style={{ width: '160px', minWidth: '140px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Balance After</div>
            </th>
            <th colSpan={1} style={{ width: '100px', minWidth: '90px' }}>
              <div className="select-none text-headings-headline text-content-tertiary">Pips</div>
            </th>
          </tr>
        </thead>
        <tbody style={{ maxHeight: '1000px', overflowY: 'scroll' }}>
          {dataToShow?.map((item: any, index: any) => (
            <ClosedTradeItem key={index} data={item} />
          ))}
        </tbody>
      </table>
      {/* Load More Button */}
      {hasMore && (
        <div className='hide-mod' style={{ textAlign: 'center', margin: '16px 0' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleLoadMore}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
}