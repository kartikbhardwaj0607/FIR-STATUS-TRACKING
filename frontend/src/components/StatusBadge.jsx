const statusMap = {
  'Pending': 'status-pending',
  'Under Review': 'status-under-review',
  'On Hold': 'status-on-hold',
  'Accepted': 'status-accepted',
  'Rejected': 'status-rejected',
  'Inspector Assigned': 'status-inspector-assigned',
  'Investigation Started': 'status-investigation',
  'Action Taken': 'status-action-taken',
  'Evidence Collected': 'status-evidence',
  'In Progress': 'status-in-progress',
  'Resolved': 'status-resolved',
};

const StatusBadge = ({ status, size = 'sm' }) => {
  const cls = statusMap[status] || 'status-pending';
  const pady = size === 'lg' ? '6px 14px' : '4px 10px';
  const fsize = size === 'lg' ? '13px' : '11px';

  return (
    <span className={cls} style={{
      padding: pady,
      borderRadius: '6px',
      fontSize: fsize,
      fontWeight: '600',
      letterSpacing: '0.3px',
      whiteSpace: 'nowrap',
      display: 'inline-block',
    }}>
      {status}
    </span>
  );
};

export default StatusBadge;
