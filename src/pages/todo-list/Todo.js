import { useQuery } from '@tanstack/react-query';
import { getTodosList } from '../../api/api';
import Loader from '../../components/Loader/Loader';
import { useLocation, Link } from 'react-router-dom';

const Todo = () => {
  const location = useLocation();
  const { data, isFetching } = useQuery({
    queryKey: ['todosList'],
    queryFn: getTodosList,
    refetchOnMount: true,
  });

  console.log(location.state);

  const styles = {
    wrapper: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 'calc(100vh - 140px)',
      padding: '20px',
      background: '#f8fafc',
    },
    card: {
      width: '100%',
      maxWidth: '760px',
      background: '#ffffff',
      padding: '22px',
      borderRadius: '10px',
      boxShadow: '0 8px 24px rgba(16,24,40,0.06)',
    },
    title: {
      margin: 0,
      marginBottom: '14px',
      textAlign: 'center',
      fontSize: '24px',
    },
    list: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'grid',
      gap: '10px',
    },
    item: {
      padding: '12px',
      borderRadius: '8px',
      background: '#f3f4f6',
    },
    itemTitle: {
      fontWeight: 600,
      marginBottom: '6px',
    },
    itemDesc: {
      color: '#4b5563',
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>Туду Ліст</h1>
        {isFetching ? (
          <Loader />
        ) : (
          <ul style={styles.list}>
            {data?.map((todo) => (
              <li key={todo.id} style={styles.item}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={styles.itemTitle}>{todo.title}</div>
                    <div style={styles.itemDesc}>{todo.description}</div>
                  </div>
                  <div style={{ marginLeft: '12px' }}>
                    <Link
                      to={`/todo-list/${todo.id}`}
                      target='_blank'
                      className='action-link'
                    >
                      Редагувати
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Todo;
