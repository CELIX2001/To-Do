import React from 'react';

function App() {
  return (
    <div style={{ 
      padding: '40px', 
      textAlign: 'center', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        maxWidth: '600px',
        width: '100%'
      }}>
        <h1 style={{ color: '#333', fontSize: '2.5rem', marginBottom: '10px' }}>
          To-Do App
        </h1>
        <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '30px' }}>
          Organize your tasks and boost your productivity
        </p>
        <div style={{ 
          background: '#f8f9fa', 
          padding: '20px', 
          borderRadius: '15px',
          border: '2px solid #e9ecef',
          marginBottom: '30px'
        }}>
          <p style={{ color: '#666', margin: 0 }}>
            Authentication is optional - you can use the app without signing in!
          </p>
        </div>
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '30px'
        }}>
          <input 
            type="text" 
            placeholder="Add a new task..."
            style={{
              flex: 1,
              padding: '12px 16px',
              border: '2px solid #e9ecef',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          />
          <button style={{
            padding: '12px 24px',
            background: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Add Task
          </button>
        </div>
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          color: '#666'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#999' }}>
            No tasks yet
          </h3>
          <p style={{ fontSize: '1.1rem' }}>
            Add your first task above to get started!
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;





