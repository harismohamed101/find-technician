INSERT INTO machines VALUES
  ('KN-01', 'Circular Knitting 01', 'Circular knitting', 'Fable KX-320', 'Knitting Hall A', 'Operational'),
  ('KN-02', 'Circular Knitting 02', 'Circular knitting', 'Fable KX-320', 'Knitting Hall A', 'Breakdown'),
  ('RP-01', 'Rotary Print Line 01', 'Rotary screen printing', 'Fable RS-8', 'Printing Hall B', 'Operational'),
  ('RP-02', 'Rotary Print Line 02', 'Rotary screen printing', 'Fable RS-12', 'Printing Hall B', 'Breakdown'),
  ('FK-01', 'Flat Knitting 01', 'Flat knitting', 'Fable FX-120', 'Knitting Hall C', 'Maintenance'),
  ('FK-02', 'Flat Knitting 02', 'Flat knitting', 'Fable FX-160', 'Knitting Hall C', 'Operational');
INSERT INTO technicians VALUES
  (1,'Arun Vale','Knitting · Mechanical','Available'),
  (2,'Mira Sen','Rotary printing · Controls','Available'),
  (3,'Dev Rao','Textile machinery · Electrical','On assignment'),
  (4,'Isha Dey','Flat knitting · Mechanical','Off shift');
INSERT INTO breakdowns (machine_id, summary, priority, status, reported_at) VALUES
  ('KN-02','Main drive stopped during production','Critical','Awaiting dispatch',strftime('%Y-%m-%dT%H:%M:%fZ','now','-38 minutes')),
  ('RP-02','Print registration fault','High','Technician en route',strftime('%Y-%m-%dT%H:%M:%fZ','now','-76 minutes'));
