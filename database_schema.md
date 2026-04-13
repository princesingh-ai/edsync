# EdSync V3 - Database Schema Documentation

The EdSync V3 project uses Supabase as its backend database. The following is a detailed overview of the existing `public` schema and its tables.

## 1. Core User Management

### `profiles`
Central user table that extends Supabase Auth.
- **id** (uuid, PK): Links to `auth.users.id`.
- **email** (text)
- **full_name** (text)
- **role** (text): Custom check `role IN ('student', 'teacher', 'parent', 'admin')`. Default: `'student'`.
- **avatar_url** (text)
- **phone** (text)

---

## 2. Academic Core

### `departments`
- **id** (uuid, PK)
- **name** (text)
- **head** (text)
- **student_count** (integer)
- **teacher_count** (integer)

### `courses`
- **id** (uuid, PK)
- **code** (text), **name** (text)
- **department_id** (uuid, FK to `departments.id`)
- **teacher_id** (uuid, FK to `profiles.id`)
- **credits** (integer), **semester** (text)
- **max_students**, **enrolled_count**

### `enrollments`
- **id** (uuid, PK)
- **student_id** (uuid, FK)
- **course_id** (uuid, FK)

---

## 3. Student Lifecycle & Grading

### `students` (Student Extracted Profile)
- **id** (uuid, PK & FK to `profiles.id`)
- **roll_no**, **class**, **program**, **semester**
- **parent_id** (uuid, FK to `profiles.id`)

### `grades`
- **id** (uuid, PK)
- **student_id**, **course_id** (uuid, FKs)
- **mid_term**, **final**, **assignments**, **total** (numeric)
- **grade** (text)

### `attendance`
- **id** (uuid, PK)
- **student_id**, **course_id** (uuid, FKs)
- **date** (date)
- **status** (text): `Present`, `Absent`, `Late`, `Excused`
- **marked_by** (uuid, FK)

---

## 4. Academic Materials & Assignments

### `assignments`
- **id** (uuid, PK)
- **course_id**, **teacher_id** (uuid, FKs)
- **title**, **description**, **due_date**

### `submissions`
- **id** (uuid, PK)
- **assignment_id**, **student_id** (uuid, FKs)
- **score**, **feedback**, **file_url**
- **status**: e.g., 'Pending'

### `materials`
- **id** (uuid, PK)
- **course_id**, **teacher_id** (uuid, FKs)
- **title**, **file_url**, **file_type**, **file_size**
- **category**

---

## 5. Scheduling & Finance

### `schedule`
- **id** (uuid, PK)
- **course_id**, **teacher_id** (uuid, FKs)
- **day_of_week**, **start_time**, **end_time**
- **room**, **is_online**, **meeting_link**

### `fees`
- **id** (uuid, PK)
- **student_id** (uuid, FK)
- **description**, **amount** (numeric), **due_date**, **status** (Paid/Due/Overdue)
- **transaction_id**

---

## 6. Communication & Admin

### `announcements`
- **id** (uuid, PK)
- **author_id**, **course_id** (uuid, FKs)
- **title**, **content**, **target_role**, **is_published**

### `messages`
- **id** (uuid, PK)
- **sender_id**, **recipient_id** (uuid, FKs)
- **subject**, **content**, **is_read**
- **parent_message_id** (uuid, FK to `messages.id`)

### `requests`
- **id** (uuid, PK)
- **from_user_id**, **to_user_id** (uuid, FKs)
- **title**, **description**, **status** (Pending, etc.)

### `audit_logs`
- **id** (uuid, PK)
- **user_id** (uuid, FK)
- **action**, **entity_type**, **entity_id**, **details** (jsonb)

---
*Note: All tables include standard auditing timestamps like `created_at` and `updated_at`. RLS (Row Level Security) is fully enabled across all entities.*
