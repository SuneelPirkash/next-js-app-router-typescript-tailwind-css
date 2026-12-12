# Data model

| Entity | Fields | Access rule |
|---|---|---|
| Rider | id, full name, phone, email, city, verification status, ID document reference, selfie reference, emergency contact name and phone, created date | Owner reads and edits own record; admins read all; documents visible only to verification staff |
| Captain | id, full name, phone, email, city, verification status, ID document reference, selfie reference, scooty registration number, licence reference, availability, created date | Owner reads and edits own record; admins read all; documents visible only to verification staff |
| VerificationRecord | id, subject type (rider/captain), subject id, documents submitted, status, reviewer, decision date, rejection reason | Verification staff and admins only |
| RideRequest | id, rider id, city, pickup, drop-off, requested time, status, fare, captain id | Rider reads own; assigned captain reads assigned; admins read all |
| Fare | city, per-ride fare rule, amount (Not provided by the client), effective date | Public read; admins edit |
| Rating | id, ride id, rater role, score, comment, created date | Participants in the ride create; admins read all |
| SafetyReport | id, ride id, reporter id, category, description, status, created date | Reporter creates and reads own; safety team and admins read all |
| ContactMessage | id, name, phone, email, message, created date | Public create; admins read |
