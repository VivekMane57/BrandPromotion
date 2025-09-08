    export default function Notification({ msg, type, onClose }) {
  if (!msg) return null;
  return (
    <div className={`fixed top-4 right-4 p-4 rounded shadow-lg text-white ${type==='success'?'bg-green-600':'bg-red-600'}`}>
      <span>{msg}</span>
      <button onClick={onClose} className="ml-4 font-bold">X</button>
    </div>
  );
}
