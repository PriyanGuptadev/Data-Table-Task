import DataTable from "../components/DataTable/DataTable";
import { users, userColumns, type User } from "../data/userData";

const DemoTable = () => {

  return (
    <div style={{ 
      height: '100vh',
      width: '100vw',
      background: '#f3f4f6',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      overflow: 'hidden'
    }}>
      <div style={{ 
        width: '90%',
      }}>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#1f2937',
          marginBottom: '24px',
          textAlign: 'center'
        }}>
          Reusable Data Table Demo
        </h2>
        <DataTable<User>
          data={users}
          columns={userColumns}
          onRowSelect={(row) => console.log("Selected:", row)}
        />
      </div>
    </div>
  );
};

export default DemoTable;
