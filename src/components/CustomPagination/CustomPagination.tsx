import { Pagination } from 'react-bootstrap';
import { useSearchParams } from 'react-router';

interface CustomPaginationProps {
  paginationLingth: number;
  lastPage: number;
}

export default function CustomPagination({
  paginationLingth,
  lastPage,
}: CustomPaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const start = Math.max(1, currentPage - paginationLingth + 1);

  const onFirst = () => {
    setSearchParams({
      page: '1',
    });
  };

  const onPrev = () => {
    setSearchParams({
      page: String(currentPage - 1),
    });
  };

  const onNext = () => {
    if (currentPage + 1 > lastPage) return;

    setSearchParams({
      page: String(currentPage + 1),
    });
  };

  const onLast = () => {
    setSearchParams({
      page: String(lastPage),
    });
  };

  return (
    <Pagination>
      <Pagination.First onClick={onFirst} />
      <Pagination.Prev onClick={onPrev} />

      {Array.from({ length: paginationLingth }, (_, index) => {
        const page = start + index;

        return (
          <Pagination.Item
            key={page}
            active={page === currentPage}
            onClick={() =>
              setSearchParams({
                page: String(page),
              })
            }
          >
            {page}
          </Pagination.Item>
        );
      })}

      <Pagination.Next onClick={onNext} />
      <Pagination.Last onClick={onLast} />
    </Pagination>
  );
}
