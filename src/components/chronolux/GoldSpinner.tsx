export function GoldSpinner() {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div
        className="w-10 h-10 rounded-full border-2 border-transparent"
        style={{
          borderTopColor: "#C9A84C",
          borderRightColor: "rgba(201,168,76,0.3)",
          animation: "chrono-spin 0.9s linear infinite",
        }}
      />
    </div>
  );
}
