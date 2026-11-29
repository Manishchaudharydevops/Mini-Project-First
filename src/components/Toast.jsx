function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={"toast toast-" + toast.type} key={toast.id}>
      {toast.message}
    </div>
  );
}

export default Toast;
