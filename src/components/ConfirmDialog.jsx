// Hộp xác nhận tự làm, thay cho window.confirm (Mục 4.2.5).
export default function ConfirmDialog({ open, title, message, onCancel, onConfirm, busy }) {
  if (!open) return null;
  return (
    <div className="dialog-overlay" onClick={busy ? undefined : onCancel}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        data-testid="confirm-dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="dialog__title" id="confirm-title">
          {title}
        </h2>
        <p className="dialog__message">{message}</p>
        <div className="dialog__actions">
          <button
            type="button"
            className="btn btn-ghost"
            data-testid="confirm-no"
            onClick={onCancel}
            disabled={busy}
          >
            Huỷ
          </button>
          <button
            type="button"
            className="btn btn-danger"
            data-testid="confirm-yes"
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? 'Đang xoá…' : 'Xoá'}
          </button>
        </div>
      </div>
    </div>
  );
}
