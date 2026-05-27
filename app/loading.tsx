export default function Loading() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #FAF8F5, #D8BFD8)",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "50px",
          height: "50px",
          border: "2px solid #C8A2C8",
          borderTop: "2px solid transparent",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />

      <p style={{ marginTop: "20px", color: "#555", fontSize: "14px" }}>
        romanur.flowers
      </p>

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}