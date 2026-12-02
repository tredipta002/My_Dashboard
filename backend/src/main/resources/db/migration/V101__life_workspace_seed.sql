/* =====================================================================
   V101 - Life & money workspace seed data (Microsoft SQL Server / Flyway)

   Idempotent: each INSERT is guarded by "does this owner already have rows
   in the table?". Tables that were previously seeded (or that came with data
   from the app / Hibernate) are skipped instead of producing duplicate rows
   or primary key violations.

   Scope of the guard: owner_id = N'local-user'. Change LOCAL_OWNER below if
   the seed belongs to another user. Because the guard is per table and per
   owner, re-running never duplicates data, but it also will not append new
   rows to a table that is already seeded for that owner. To re-seed one
   table, delete its rows for that owner first.

   No GO separators; one semicolon per guarded block, after END.
   ===================================================================== */

/* routine_block - 154 row(s) */
IF NOT EXISTS (SELECT 1 FROM dbo.routine_block WHERE owner_id = N'local-user')
BEGIN
    INSERT INTO routine_block (id, owner_id, day_of_week, start_time, end_time, minutes, activity, category, details, sort_order) VALUES
    ('2F8405B4-9932-4F1A-A849-62071DD831EE', 'local-user', 'Monday', '02:15', '03:00', 45, N'Wake up, wash, leave for the station', N'Other', N'Banana + 15 g peanuts. Bag check: whey shaker, snacks, earplugs, eye mask, charger, offline notes (formula sheet, GA notes, saved quizzes).', 1),
    ('0A104D19-3232-4C92-B3DB-15893525AA7D', 'local-user', 'Monday', '03:00', '05:15', 135, N'Train: sleep', N'Sleep', N'About 2 hours of sleep on the train. Alarm for 5:15 AM; keep the bag secure.', 2),
    ('B369AB9B-4476-4736-A99B-D251137B8F61', 'local-user', 'Monday', '05:15', '05:45', 30, N'Train: news, current affairs + market wrap', N'News & current affairs', N'Headlines and editorial for exam current affairs, then global cues and key market news.', 3),
    ('EC717BA7-492D-40BB-9169-F22E357AB639', 'local-user', 'Monday', '05:45', '06:15', 30, N'Train: breakfast', N'Cooking & meals', N'Hot eggs from the pantry/station vendor + banana.', 4),
    ('FED0F599-647B-42AE-B3F3-C8B1F54CD8AE', 'local-user', 'Monday', '06:15', '07:45', 90, N'Train: exam prep (offline)', N'Exam prep', N'GA + English notes and saved quizzes. No laptop needed. Note 5 current-affairs points.', 5),
    ('654ECF3A-AB38-4D18-B284-83CAE363424F', 'local-user', 'Monday', '07:45', '08:20', 35, N'Train: tech skills theory', N'Tech skills', N'Offline video or notes: one topic from the DSA / stack roadmap.', 6),
    ('88102504-0440-4757-965A-15CD7BD22C87', 'local-user', 'Monday', '08:20', '08:55', 35, N'Train: stock market research', N'Stock market', N'Chart study, watchlist and the week''s trade ideas.', 7),
    ('DE657EF5-203B-4709-B0E8-81406AE6F351', 'local-user', 'Monday', '08:55', '09:15', 20, N'Arrive: freshen up', N'Other', N'Wash, change, drink water.', 8),
    ('D4D93DFD-1196-404F-9DB9-752DB488138F', 'local-user', 'Monday', '09:15', '09:45', 30, N'Plan the week', N'Planning & revision', N'Set weekly exam topics, mock slots and top 3 priorities (Exam Syllabus tab).', 9),
    ('F8954605-2E9E-438F-B5CD-116D18F407AF', 'local-user', 'Monday', '09:45', '10:00', 15, N'Settle in at office', N'Office & commute', NULL, 10),
    ('4DEF04CF-87B9-45E3-9483-AE575F3DDEFC', 'local-user', 'Monday', '10:00', '13:30', 210, N'Office', N'Office & commute', NULL, 11),
    ('B7986B89-F4AF-4424-9780-D7F196384776', 'local-user', 'Monday', '13:30', '13:50', 20, N'Lunch (office canteen)', N'Cooking & meals', N'Rice + dal + egg/fish curry + sabzi.', 12),
    ('6A9CC195-25DD-46EE-9734-288AB0BC5445', 'local-user', 'Monday', '13:50', '14:05', 15, N'Walk after lunch', N'Recovery & walking', N'Recall 5 formulas or 5 vocab words while walking.', 13),
    ('440C4AA2-263A-4F6E-93CC-6B5FB2062D4C', 'local-user', 'Monday', '14:05', '18:00', 235, N'Office', N'Office & commute', N'4:30 PM snack: peanuts + chana. 5:45 PM banana before the workout.', 14),
    ('569FA83F-84AC-454D-BF59-A4D152AF5744', 'local-user', 'Monday', '18:00', '18:15', 15, N'Return to room', N'Office & commute', NULL, 15),
    ('A272E02F-C82B-46EF-8232-228B6E9E647B', 'local-user', 'Monday', '18:15', '19:00', 45, N'Workout: Session U1, push + core', N'Workout', N'Moved to the evening because of the morning train. See Workout Plan.', 16),
    ('8B749050-BA4F-48EF-A1EA-3CF7EFFCC16E', 'local-user', 'Monday', '19:00', '19:10', 10, N'Shower', N'Other', NULL, 17),
    ('8D1263C1-8552-4277-9940-53794D174B54', 'local-user', 'Monday', '19:10', '19:50', 40, N'Cook and eat dinner (one pot)', N'Cooking & meals', N'3 rotis + soya or egg curry + sabzi. Protein within an hour of the workout.', 18),
    ('675A6D89-CE62-47A6-976A-93ABF244C6D4', 'local-user', 'Monday', '19:50', '21:05', 75, N'Exam prep: Quant revision + timed practice', N'Exam prep', N'Revise last week''s Quant topics, then 25 timed questions. Log mistakes.', 19),
    ('79C80501-AEC2-4AFB-BE29-0CE5BA099426', 'local-user', 'Monday', '21:05', '21:20', 15, N'Daily revision + plan Tuesday', N'Planning & revision', N'Review today; set Tuesday''s targets.', 20),
    ('CD6D71FD-2444-4DC4-BC4E-24024C3CC22F', 'local-user', 'Monday', '21:20', '21:30', 10, N'Wind down (no screens)', N'Other', NULL, 21),
    ('9DEB8EE3-1672-467F-824E-711EF543F15B', 'local-user', 'Monday', '21:30', '05:15', 465, N'Sleep (7 h 45 m)', N'Sleep', N'Recovery night after the 3 AM start.', 22),
    ('F7EA2928-A02F-405F-97D4-00AA2C35666F', 'local-user', 'Tuesday', '05:15', '05:30', 15, N'Wake up, freshen up, banana + peanuts', N'Other', N'Pre-workout snack.', 1),
    ('6601D186-031F-437A-9954-B43063F4F808', 'local-user', 'Tuesday', '05:30', '06:10', 40, N'Workout: Session L1, legs', N'Workout', N'See Workout Plan.', 2),
    ('1C380F95-B3AE-41E3-8EF9-391CD136FCE1', 'local-user', 'Tuesday', '06:10', '06:20', 10, N'Shower', N'Other', NULL, 3),
    ('E8B19E36-51C1-46A9-A09E-362E446ED183', 'local-user', 'Tuesday', '06:20', '06:50', 30, N'Cook breakfast + pack office lunch (one session)', N'Cooking & meals', N'Pressure cooker: rice + dal in tiers while you make the bhurji. Pack the tiffin boiling hot.', 4),
    ('C86EBEB6-19E7-4A74-841B-533418F55612', 'local-user', 'Tuesday', '06:50', '07:10', 20, N'Breakfast (post-workout)', N'Cooking & meals', N'Protein within about an hour of training.', 5),
    ('7EC4CEAD-F87B-4CFF-A742-D8E863317133', 'local-user', 'Tuesday', '07:10', '07:25', 15, N'News & current affairs', N'News & current affairs', N'Headlines + 5 current-affairs notes; glance at the market pre-open.', 6),
    ('B667226B-031A-4054-A66D-1505DCC8B023', 'local-user', 'Tuesday', '07:25', '08:40', 75, N'Exam prep: block 1', N'Exam prep', N'Quant: learn one new topic (formulas + 10 worked examples).', 7),
    ('52CCBFF1-2484-4AF9-8B22-65E2FEC8075C', 'local-user', 'Tuesday', '08:40', '08:50', 10, N'Meditation (10 min)', N'Meditation', N'One session a day.', 8),
    ('CC7727CD-FFD5-48A8-B15B-8ED4AA22B74F', 'local-user', 'Tuesday', '08:50', '09:25', 35, N'Tech skills: DSA', N'Tech skills', N'Weekly DSA topic (see Sector Plan): one concept + 1-2 problems. Log in DSA Tracker.', 9),
    ('CDCA2EE0-001E-41EB-9253-E25C91DA84DA', 'local-user', 'Tuesday', '09:25', '09:45', 20, N'Get ready', N'Other', NULL, 10),
    ('E75CA988-E145-4738-9BD1-5DEE0BC6E2A6', 'local-user', 'Tuesday', '09:45', '10:00', 15, N'Travel to office', N'Office & commute', NULL, 11),
    ('3DD99DB0-711A-43FF-9761-75D427D2E0D9', 'local-user', 'Tuesday', '10:00', '13:30', 210, N'Office', N'Office & commute', NULL, 12),
    ('DE9026D0-7CE5-4384-BEA3-FB3072038DA3', 'local-user', 'Tuesday', '13:30', '13:50', 20, N'Lunch (tiffin)', N'Cooking & meals', NULL, 13),
    ('3EE757DD-D853-4B38-838E-804AD027F9F9', 'local-user', 'Tuesday', '13:50', '14:05', 15, N'Walk after lunch', N'Recovery & walking', N'Recall 5 formulas or 5 vocab words while walking.', 14),
    ('5D4CC2CA-1FD3-4FFA-ABD9-8D726AC0A264', 'local-user', 'Tuesday', '14:05', '18:00', 235, N'Office', N'Office & commute', N'4:30 PM snack: freshly boiled egg + peanuts.', 15),
    ('158B0A65-C19B-4D06-9D14-655BCE32A92C', 'local-user', 'Tuesday', '18:00', '18:15', 15, N'Return to room', N'Office & commute', NULL, 16),
    ('219866C7-15F2-4FEC-9A14-0CCD952E29A3', 'local-user', 'Tuesday', '18:15', '18:40', 25, N'Evening walk + buy fresh eggs / fish / vegetables', N'Recovery & walking', NULL, 17),
    ('E839CCAF-249B-44AC-8A10-E154A1CC4577', 'local-user', 'Tuesday', '18:40', '19:10', 30, N'Cook dinner', N'Cooking & meals', NULL, 18),
    ('4337BB12-3248-4E0E-AF6B-52DFC7B65E87', 'local-user', 'Tuesday', '19:10', '19:35', 25, N'Dinner', N'Cooking & meals', NULL, 19),
    ('6BCBA093-3796-4B59-860A-196658183AD4', 'local-user', 'Tuesday', '19:35', '20:30', 55, N'Exam prep: block 2', N'Exam prep', N'Quant practice: 25 timed questions, then log every mistake.', 20),
    ('A3E5A8ED-9FAC-48D2-B3C6-BFA79DEF7D36', 'local-user', 'Tuesday', '20:30', '21:10', 40, N'Tech skills: project / stack', N'Tech skills', N'Spring Boot / React / SQL skill project: one small deliverable per session.', 21),
    ('441DD57F-2732-4A15-B9C9-1CAF88576AB7', 'local-user', 'Tuesday', '21:10', '21:45', 35, N'Stock market research', N'Stock market', N'Technical analysis and risk management.', 22),
    ('66537AE4-B9C5-43A1-859C-AA49E32684C6', 'local-user', 'Tuesday', '21:45', '22:00', 15, N'Daily revision + planning', N'Planning & revision', N'Review, set tomorrow''s top 3.', 23),
    ('1D35CB31-FE99-48BE-B4B8-01012A58B086', 'local-user', 'Tuesday', '22:00', '22:15', 15, N'Wind down (no screens)', N'Other', NULL, 24),
    ('26747DA4-46A7-4671-A64B-4B1C2650F4ED', 'local-user', 'Tuesday', '22:15', '05:15', 420, N'Sleep (7 h)', N'Sleep', NULL, 25),
    ('93B362AD-C760-4CA1-96E9-93BB10DC82FF', 'local-user', 'Wednesday', '05:15', '05:30', 15, N'Wake up, freshen up, banana + peanuts', N'Other', N'Pre-workout snack.', 1),
    ('5ED57F50-29D6-411D-9D0D-7B0EF2213C9C', 'local-user', 'Wednesday', '05:30', '06:10', 40, N'Workout: Session P1, pull + core', N'Workout', N'See Workout Plan.', 2),
    ('787D3CF1-F8AC-4213-B9EB-4BE8F1730527', 'local-user', 'Wednesday', '06:10', '06:20', 10, N'Shower', N'Other', NULL, 3),
    ('271DF154-BBFB-46C2-9423-5A23E12FF7DF', 'local-user', 'Wednesday', '06:20', '06:50', 30, N'Cook breakfast + pack office lunch (one session)', N'Cooking & meals', N'Pressure cooker: rice + dal in tiers while you make the bhurji. Pack the tiffin boiling hot.', 4),
    ('F4C1B913-0A23-40A5-A087-5E2DC97B42D5', 'local-user', 'Wednesday', '06:50', '07:10', 20, N'Breakfast (post-workout)', N'Cooking & meals', N'Protein within about an hour of training.', 5),
    ('04320540-10CD-4DDB-B6FA-D6E9587216A6', 'local-user', 'Wednesday', '07:10', '07:25', 15, N'News & current affairs', N'News & current affairs', N'Headlines + 5 current-affairs notes; glance at the market pre-open.', 6),
    ('0096FF5D-2AEC-4808-A3A7-E21D20A612B2', 'local-user', 'Wednesday', '07:25', '08:40', 75, N'Exam prep: block 1', N'Exam prep', N'Reasoning: learn one new topic and its shortcuts.', 7),
    ('2D785E66-9A01-422F-A94C-008F14E04AFA', 'local-user', 'Wednesday', '08:40', '08:50', 10, N'Meditation (10 min)', N'Meditation', N'One session a day.', 8),
    ('0E94F03C-37F5-46B5-84DA-4651ECEA3DDC', 'local-user', 'Wednesday', '08:50', '09:25', 35, N'Tech skills: DSA', N'Tech skills', N'Weekly DSA topic (see Sector Plan): one concept + 1-2 problems. Log in DSA Tracker.', 9),
    ('A58DF185-E380-4C82-99A7-B69656743200', 'local-user', 'Wednesday', '09:25', '09:45', 20, N'Get ready', N'Other', NULL, 10),
    ('03A4B5B1-6AB8-4F32-BDBB-493DAB519E24', 'local-user', 'Wednesday', '09:45', '10:00', 15, N'Travel to office', N'Office & commute', NULL, 11),
    ('278175DB-7A52-4EBA-BAD3-E4D9C7FE017C', 'local-user', 'Wednesday', '10:00', '13:30', 210, N'Office', N'Office & commute', NULL, 12),
    ('96909452-22AC-4086-B8DA-C6EF01F82323', 'local-user', 'Wednesday', '13:30', '13:50', 20, N'Lunch (tiffin)', N'Cooking & meals', NULL, 13),
    ('B0866BF8-729A-458D-AEF3-BD65168C4171', 'local-user', 'Wednesday', '13:50', '14:05', 15, N'Walk after lunch', N'Recovery & walking', N'Recall 5 formulas or 5 vocab words while walking.', 14),
    ('512F61E6-D501-43AB-A1D5-8F5798BE7680', 'local-user', 'Wednesday', '14:05', '18:00', 235, N'Office', N'Office & commute', N'4:30 PM snack: freshly boiled egg + peanuts.', 15),
    ('B9AFD868-DE0D-463C-8A1A-74FE4D53DE70', 'local-user', 'Wednesday', '18:00', '18:15', 15, N'Return to room', N'Office & commute', NULL, 16),
    ('9385518B-AF44-4E8E-8400-024239B59E9C', 'local-user', 'Wednesday', '18:15', '18:40', 25, N'Evening walk + buy fresh eggs / fish / vegetables', N'Recovery & walking', NULL, 17),
    ('B05310D6-0603-4003-898B-7ED702AC0B8A', 'local-user', 'Wednesday', '18:40', '19:10', 30, N'Cook dinner', N'Cooking & meals', NULL, 18),
    ('0F56A3C2-EB72-4D25-8359-FCB026317F0B', 'local-user', 'Wednesday', '19:10', '19:35', 25, N'Dinner', N'Cooking & meals', NULL, 19),
    ('16F0AA4C-6265-4BE2-9CDA-AF117BB3A15F', 'local-user', 'Wednesday', '19:35', '20:30', 55, N'Exam prep: block 2', N'Exam prep', N'Reasoning practice: 25 timed questions, then log mistakes.', 20),
    ('73EA458E-57E0-45D8-AB27-3D7D24CD00D9', 'local-user', 'Wednesday', '20:30', '21:10', 40, N'Tech skills: project / stack', N'Tech skills', N'Spring Boot / React / SQL skill project: one small deliverable per session.', 21),
    ('98208238-879E-4E74-93FB-1B0AFAC29BF5', 'local-user', 'Wednesday', '21:10', '21:45', 35, N'Stock market research', N'Stock market', N'Backtesting and strategy review.', 22),
    ('21A7A29A-F9F8-402A-B95E-DE0234003A7C', 'local-user', 'Wednesday', '21:45', '22:00', 15, N'Daily revision + planning', N'Planning & revision', N'Review, set tomorrow''s top 3.', 23),
    ('D3212A19-3CD5-405F-B0F5-2BF01874A74D', 'local-user', 'Wednesday', '22:00', '22:15', 15, N'Wind down (no screens)', N'Other', NULL, 24),
    ('C0BCE276-0687-40F5-BF2B-36D6C938588A', 'local-user', 'Wednesday', '22:15', '05:15', 420, N'Sleep (7 h)', N'Sleep', NULL, 25),
    ('D944EA6A-7E84-4209-BC1A-113E0E369B7B', 'local-user', 'Thursday', '05:15', '05:30', 15, N'Wake up, freshen up, banana + peanuts', N'Other', N'Skip the snack on recovery days.', 1),
    ('87C9F00A-A466-4036-A09C-8AA84524D514', 'local-user', 'Thursday', '05:30', '06:10', 40, N'Recovery: brisk walk + mobility', N'Recovery & walking', N'No hard training today. See Workout Plan.', 2),
    ('F9607901-0E94-48E1-8EB3-0E1A38E4FD04', 'local-user', 'Thursday', '06:10', '06:20', 10, N'Shower', N'Other', NULL, 3),
    ('13AF04D8-ADD0-46BE-95B1-07155C564A05', 'local-user', 'Thursday', '06:20', '06:50', 30, N'Cook breakfast + pack office lunch (one session)', N'Cooking & meals', N'Pressure cooker: rice + dal in tiers while you make the bhurji. Pack the tiffin boiling hot.', 4),
    ('6679AAA8-C9CC-49E0-A1A4-345DEF38BF5E', 'local-user', 'Thursday', '06:50', '07:10', 20, N'Breakfast (post-workout)', N'Cooking & meals', N'Protein within about an hour of training.', 5),
    ('5ACB3B06-58A0-4A03-9E47-D5023DCCE68A', 'local-user', 'Thursday', '07:10', '07:25', 15, N'News & current affairs', N'News & current affairs', N'Headlines + 5 current-affairs notes; glance at the market pre-open.', 6),
    ('783C1C28-F1FF-403E-99B5-B2D5AC11ED8F', 'local-user', 'Thursday', '07:25', '08:40', 75, N'Exam prep: block 1', N'Exam prep', N'English: grammar or vocabulary topic + 1 comprehension passage.', 7),
    ('6E742B8F-C31C-435E-B8EB-7A6D7D6AE9F4', 'local-user', 'Thursday', '08:40', '08:50', 10, N'Meditation (10 min)', N'Meditation', N'One session a day.', 8),
    ('184B8A2C-68FA-4570-8D2F-04D780F26882', 'local-user', 'Thursday', '08:50', '09:25', 35, N'Tech skills: DSA', N'Tech skills', N'Weekly DSA topic (see Sector Plan): one concept + 1-2 problems. Log in DSA Tracker.', 9),
    ('8F8A2DD6-445B-43C4-8889-3A07F07C71C7', 'local-user', 'Thursday', '09:25', '09:45', 20, N'Get ready', N'Other', NULL, 10),
    ('D82BA730-E9BD-4DD5-80BC-714ED58A9CE8', 'local-user', 'Thursday', '09:45', '10:00', 15, N'Travel to office', N'Office & commute', NULL, 11),
    ('112AFF97-9A47-470C-8505-38F5732ECE50', 'local-user', 'Thursday', '10:00', '13:30', 210, N'Office', N'Office & commute', NULL, 12),
    ('2444DEF1-662C-4B91-898C-EE912ABE02F5', 'local-user', 'Thursday', '13:30', '13:50', 20, N'Lunch (tiffin)', N'Cooking & meals', NULL, 13),
    ('628F0120-7472-4949-8CA3-FD46EA1731A1', 'local-user', 'Thursday', '13:50', '14:05', 15, N'Walk after lunch', N'Recovery & walking', N'Recall 5 formulas or 5 vocab words while walking.', 14),
    ('EA5F9D82-5DBF-4D41-AAF4-D2EB5D816518', 'local-user', 'Thursday', '14:05', '18:00', 235, N'Office', N'Office & commute', N'4:30 PM snack: freshly boiled egg + peanuts.', 15),
    ('12E2CD7B-D8B0-430D-9C9D-B3F5A8AC32B2', 'local-user', 'Thursday', '18:00', '18:15', 15, N'Return to room', N'Office & commute', NULL, 16),
    ('9470A00A-5350-48DD-AA40-6BB0F59AE658', 'local-user', 'Thursday', '18:15', '18:40', 25, N'Evening walk + buy fresh eggs / fish / vegetables', N'Recovery & walking', NULL, 17),
    ('BAAA04EC-A242-4F7B-8EBA-E0E7EB3542CB', 'local-user', 'Thursday', '18:40', '19:10', 30, N'Cook dinner', N'Cooking & meals', NULL, 18),
    ('AE735D75-C85A-440C-BE85-DB57CD467DB2', 'local-user', 'Thursday', '19:10', '19:35', 25, N'Dinner', N'Cooking & meals', NULL, 19),
    ('40BD05FF-2E9F-48F5-B4A0-94F9B3BEEE09', 'local-user', 'Thursday', '19:35', '20:30', 55, N'Exam prep: block 2', N'Exam prep', N'English practice: 20 questions + 10 new words into flashcards.', 20),
    ('4C1D2C28-4CFF-4652-B03B-B9696ECD8D86', 'local-user', 'Thursday', '20:30', '21:10', 40, N'Tech skills: project / stack', N'Tech skills', N'Spring Boot / React / SQL skill project: one small deliverable per session.', 21),
    ('3CDE6397-D5E7-40E2-B089-A9A47BF71D45', 'local-user', 'Thursday', '21:10', '21:45', 35, N'Stock market research', N'Stock market', N'Fundamentals: one company or sector from the Sector Plan.', 22),
    ('17C1F882-23E8-4FD3-BA34-09F850F57509', 'local-user', 'Thursday', '21:45', '22:00', 15, N'Daily revision + planning', N'Planning & revision', N'Review, set tomorrow''s top 3.', 23),
    ('846A10A0-22BF-4BB8-984F-4D7D480085ED', 'local-user', 'Thursday', '22:00', '22:15', 15, N'Wind down (no screens)', N'Other', NULL, 24),
    ('70C23DE0-F1A5-4B67-A32A-FD08B259D518', 'local-user', 'Thursday', '22:15', '05:15', 420, N'Sleep (7 h)', N'Sleep', NULL, 25),
    ('641C7016-1FB0-499C-8338-D3D00928B8F7', 'local-user', 'Friday', '05:15', '05:30', 15, N'Wake up, freshen up, banana + peanuts', N'Other', N'Pre-workout snack.', 1),
    ('19ED6D01-BD0A-4027-840F-E330F5864F60', 'local-user', 'Friday', '05:30', '06:10', 40, N'Workout: Session F1, full-body circuit', N'Workout', N'See Workout Plan.', 2),
    ('9FCB2E17-D12A-4286-A80F-9F899A01E961', 'local-user', 'Friday', '06:10', '06:20', 10, N'Shower', N'Other', NULL, 3),
    ('F8283385-0908-43C1-ADFD-5DE3EBC81D37', 'local-user', 'Friday', '06:20', '06:50', 30, N'Cook breakfast + pack office lunch (one session)', N'Cooking & meals', N'Pressure cooker: rice + dal in tiers while you make the bhurji. Pack the tiffin boiling hot.', 4),
    ('89748628-1E41-460D-97F9-35956DE6E49E', 'local-user', 'Friday', '06:50', '07:10', 20, N'Breakfast (post-workout)', N'Cooking & meals', N'Protein within about an hour of training.', 5),
    ('63CD00A7-C7C3-4889-8665-14E2EDA93EDD', 'local-user', 'Friday', '07:10', '07:25', 15, N'News & current affairs', N'News & current affairs', N'Headlines + 5 current-affairs notes; glance at the market pre-open.', 6),
    ('2A385EF6-971C-4BDD-A414-C6F040CE0E70', 'local-user', 'Friday', '07:25', '08:40', 75, N'Exam prep: block 1', N'Exam prep', N'General awareness: one subject (history, geography, polity, economy or science).', 7),
    ('5DC9027B-C6CC-4CA1-9EB9-946DDE1B7B70', 'local-user', 'Friday', '08:40', '08:50', 10, N'Meditation (10 min)', N'Meditation', N'One session a day.', 8),
    ('4C5E6441-3D0D-4B45-8A8A-33B1772352BD', 'local-user', 'Friday', '08:50', '09:25', 35, N'Tech skills: DSA', N'Tech skills', N'Weekly DSA topic (see Sector Plan): one concept + 1-2 problems. Log in DSA Tracker.', 9),
    ('BDB0314C-D13F-440E-9D89-C45151D5C6F3', 'local-user', 'Friday', '09:25', '09:45', 20, N'Get ready', N'Other', NULL, 10),
    ('DB62BB8C-38C1-46EB-A34E-CD2E85840794', 'local-user', 'Friday', '09:45', '10:00', 15, N'Travel to office', N'Office & commute', NULL, 11),
    ('59E52632-EB39-48C3-906A-9DD4426ACEAD', 'local-user', 'Friday', '10:00', '13:30', 210, N'Office', N'Office & commute', NULL, 12),
    ('4AF76275-ADC0-4B80-B689-AE03134B3548', 'local-user', 'Friday', '13:30', '13:50', 20, N'Lunch (tiffin)', N'Cooking & meals', NULL, 13),
    ('557067A9-3A38-4730-82F2-3E24250A3CBB', 'local-user', 'Friday', '13:50', '14:05', 15, N'Walk after lunch', N'Recovery & walking', N'Recall 5 formulas or 5 vocab words while walking.', 14),
    ('7619E873-5081-4AF7-ABB5-17AFCD16C934', 'local-user', 'Friday', '14:05', '18:00', 235, N'Office', N'Office & commute', N'4:30 PM snack: freshly boiled egg + peanuts.', 15),
    ('43684FD7-B3DF-4756-B890-93EFCF97B806', 'local-user', 'Friday', '18:00', '19:00', 60, N'Leave office, travel to station, buy a hot dinner', N'Office & commute', N'Choose 3 rotis or rice + dal + egg curry.', 16),
    ('ACE66BB7-0BA8-484E-933F-3CFD6426DF84', 'local-user', 'Friday', '19:00', '19:30', 30, N'Train: dinner', N'Cooking & meals', NULL, 17),
    ('9C5CEF77-887A-42BA-80DD-7A80B63CE2F9', 'local-user', 'Friday', '19:30', '20:45', 75, N'Train: exam prep (weekly capsule + sectional quiz)', N'Exam prep', N'Current-affairs capsule for the week on the phone, then one sectional quiz.', 18),
    ('E47A1A69-0D1F-4F8D-AC5A-5A43FDCC3926', 'local-user', 'Friday', '20:45', '21:45', 60, N'Train: weekly stock market review', N'Stock market', N'Portfolio, trade journal, watchlist for next week.', 19),
    ('A8422665-02B6-4887-95C9-8DB9169D3D24', 'local-user', 'Friday', '21:45', '22:30', 45, N'Train: weekly tech review', N'Tech skills', N'GitHub review, DSA problem log, one offline topic.', 20),
    ('C0FA9491-A1F7-4F62-A264-84B69BBDF156', 'local-user', 'Friday', '22:30', '23:00', 30, N'Train: reading', N'Reading', N'Book or business reading.', 21),
    ('E5E6E037-6707-485D-A4D9-5CA087CC69DD', 'local-user', 'Friday', '23:00', '23:30', 30, N'Train: plan the weekend and pack up', N'Planning & revision', N'Mock test slot and weekend targets.', 22),
    ('AC2083CF-CC1F-46E6-8EFC-A1C83A76BBFC', 'local-user', 'Friday', '23:30', '00:15', 45, N'Reach home, wash, settle', N'Other', NULL, 23),
    ('AF86C07F-8F69-41D5-9ABA-5A5D22BF49E0', 'local-user', 'Friday', '00:15', '07:30', 435, N'Sleep (7 h 15 m)', N'Sleep', N'Sleep in on Saturday if you can.', 24),
    ('615CF369-7D42-458B-ACE6-36187C6306F1', 'local-user', 'Saturday', '07:30', '07:45', 15, N'Wake up, freshen up, banana + peanuts', N'Other', NULL, 1),
    ('497C487D-EC70-4A80-8B1F-26C16DE43C06', 'local-user', 'Saturday', '07:45', '08:30', 45, N'Workout: Session C1, core + jog/walk', N'Workout', N'See Workout Plan.', 2),
    ('D1789620-CECF-441A-A720-AF6C25029041', 'local-user', 'Saturday', '08:30', '08:40', 10, N'Shower', N'Other', NULL, 3),
    ('B681278D-DA53-43EA-8E9A-FEFA9EB5216B', 'local-user', 'Saturday', '08:40', '09:00', 20, N'News & current affairs', N'News & current affairs', N'Weekly current-affairs notes.', 4),
    ('83BABB33-FE1B-4E7D-91E7-962A3A9FA062', 'local-user', 'Saturday', '09:00', '09:45', 45, N'Breakfast with family', N'Cooking & meals', NULL, 5),
    ('DB78F0CA-86FA-4F56-A043-EA53E528C036', 'local-user', 'Saturday', '09:45', '11:45', 120, N'Exam prep: full-length mock test', N'Exam prep', N'Exam conditions: timer on, no phone, no notes. Log in Mock Tests.', 6),
    ('AD7BCA50-54E5-47D2-ADBE-80861503A79B', 'local-user', 'Saturday', '11:45', '12:45', 60, N'Exam prep: mock analysis + error log', N'Exam prep', N'Review every wrong and guessed question; write the reason.', 7),
    ('5D49F80C-3DC3-4BCF-BC51-C4E73EF05278', 'local-user', 'Saturday', '12:45', '13:45', 60, N'Lunch + rest', N'Cooking & meals', NULL, 8),
    ('66B36699-51E9-4236-B7B7-977BBAE5BBB1', 'local-user', 'Saturday', '13:45', '15:45', 120, N'Tech skills: deep project work', N'Tech skills', N'Two uninterrupted hours.', 9),
    ('488131EA-F38D-4243-BD00-A03F994A95D9', 'local-user', 'Saturday', '15:45', '17:15', 90, N'Stock market: backtesting and research', N'Stock market', N'Backtest one setup; update the Trade Journal.', 10),
    ('79A3ADF2-F0F5-4D5C-9AD8-A0B7F2C50ADC', 'local-user', 'Saturday', '17:15', '18:00', 45, N'Evening walk', N'Recovery & walking', NULL, 11),
    ('7C9BBB2D-5240-4AF4-A046-7DEDE4A0B8D4', 'local-user', 'Saturday', '18:00', '19:00', 60, N'Exam prep: weak-topic practice', N'Exam prep', N'Pick the two weakest topics from the mock and drill them.', 12),
    ('111C4890-E601-47B7-8410-85DA47F16FA5', 'local-user', 'Saturday', '19:00', '20:00', 60, N'Dinner', N'Cooking & meals', NULL, 13),
    ('ECCD784F-2199-4D0A-B483-6548BCB9C529', 'local-user', 'Saturday', '20:00', '21:00', 60, N'Family time', N'Family & personal', NULL, 14),
    ('4F0CFEF3-8ADF-4CB0-A333-B61F90A1BD5B', 'local-user', 'Saturday', '21:00', '21:45', 45, N'Reading', N'Reading', N'Book or business reading.', 15),
    ('27A6455D-BD8A-4494-8CC0-2B779395177E', 'local-user', 'Saturday', '21:45', '22:00', 15, N'Plan next week, wind down', N'Planning & revision', NULL, 16),
    ('0BEAC1CF-4D62-4DCC-91CE-DC8A5F37B5B1', 'local-user', 'Saturday', '22:00', '06:30', 510, N'Sleep (8 h 30 m)', N'Sleep', NULL, 17),
    ('E9E7FA6F-9892-4A28-AF6C-E0AD4F6A8FF9', 'local-user', 'Sunday', '06:30', '06:45', 15, N'Wake up, freshen up, banana', N'Other', NULL, 1),
    ('D3742505-23BA-46C1-A7AF-5D6FB2B8B2FD', 'local-user', 'Sunday', '06:45', '07:30', 45, N'Active recovery: brisk walk + mobility', N'Recovery & walking', N'See Workout Plan.', 2),
    ('879EFA89-4F8C-49CD-B0AF-32068C36F02B', 'local-user', 'Sunday', '07:30', '07:50', 20, N'News & current affairs + week-ahead market calendar', N'News & current affairs', NULL, 3),
    ('2A7D977A-8228-4EA9-8589-3753B5F54425', 'local-user', 'Sunday', '07:50', '08:35', 45, N'Breakfast with family', N'Cooking & meals', NULL, 4),
    ('B22CCFF0-6CAD-402B-8896-B5BF1058F6B4', 'local-user', 'Sunday', '08:35', '10:35', 120, N'Exam prep: sectional tests + analysis', N'Exam prep', N'One sectional test in each of the two weakest sections, then analyse.', 5),
    ('E3449715-B106-4E4D-A921-38421980D689', 'local-user', 'Sunday', '10:35', '12:35', 120, N'Tech skills: project / DSA sprint', N'Tech skills', NULL, 6),
    ('C8020A48-73BF-4285-93E5-B9F4A53A3BC8', 'local-user', 'Sunday', '12:35', '14:15', 100, N'Family and personal work; grocery run', N'Family & personal', NULL, 7),
    ('2BFDB5AD-0B32-4BAA-9F63-0D0B967F9A82', 'local-user', 'Sunday', '14:15', '15:00', 45, N'Lunch + rest', N'Cooking & meals', NULL, 8),
    ('F03D0D0D-9807-446B-943E-DE4020A0F9E4', 'local-user', 'Sunday', '15:00', '15:30', 30, N'Reading', N'Reading', N'Book or business reading.', 9),
    ('3C39223B-939A-4BA5-A5C6-2B4501FAB948', 'local-user', 'Sunday', '15:30', '17:15', 105, N'Exam prep: weekly revision', N'Exam prep', N'Formulas, vocabulary, error log and current-affairs notes.', 10),
    ('6FFCA985-BADA-4F53-A06B-089CB554CEFF', 'local-user', 'Sunday', '17:15', '18:15', 60, N'Stock market: week-ahead prep + trade journal', N'Stock market', NULL, 11),
    ('775A8AAF-286F-48AC-BBCF-029FC39841E9', 'local-user', 'Sunday', '18:15', '18:45', 30, N'Pack for Monday''s train; lay out clothes', N'Planning & revision', N'Whey shaker, snacks, earplugs, eye mask, charger, offline notes, ticket.', 12),
    ('C08E6059-57F4-4ACD-B16F-887091A1FFA8', 'local-user', 'Sunday', '18:45', '19:30', 45, N'Early dinner', N'Cooking & meals', NULL, 13),
    ('FF07ED10-F600-4B8E-B80D-1235123632B5', 'local-user', 'Sunday', '19:30', '19:50', 20, N'Weekly review + set alarms (2:15 AM)', N'Planning & revision', N'Fill Weekly History and Body Tracker.', 14),
    ('04187080-2352-4D2E-BC30-95643A92EC53', 'local-user', 'Sunday', '19:50', '20:00', 10, N'Wind down', N'Other', NULL, 15),
    ('2AAF9674-698B-4D96-AAA2-04954B81A3E2', 'local-user', 'Sunday', '20:00', '02:15', 375, N'Sleep (6 h 15 m) + about 2 h more on the train', N'Sleep', NULL, 16)
END;

/* workout_plan - 7 row(s) */
IF NOT EXISTS (SELECT 1 FROM dbo.workout_plan WHERE owner_id = N'local-user')
BEGIN
    INSERT INTO workout_plan (id, owner_id, session_code, day_of_week, session_name, start_time, duration_min, met, session_type) VALUES
    ('862E8AFE-F787-4BFA-989F-FCEFC90E70EA', 'local-user', 'U1', 'Monday', N'U1: Push + core', '18:15', 45, 5.5, 'Hard'),
    ('4C61C1EA-1A76-45CC-B5D5-EC3D0DBC4BA3', 'local-user', 'L1', 'Tuesday', N'L1: Legs', '05:30', 40, 5.5, 'Hard'),
    ('1ACD605E-DB1C-4BB7-BC89-365C278DAD60', 'local-user', 'P1', 'Wednesday', N'P1: Pull + core', '05:30', 40, 5.5, 'Hard'),
    ('6C618A4F-7287-4E62-B749-006D26379BBB', 'local-user', 'Recovery', 'Thursday', N'Recovery: brisk walk + mobility', '05:30', 40, 3.0, 'Recovery'),
    ('9112B657-1D2F-492D-9341-B3C781422808', 'local-user', 'F1', 'Friday', N'F1: Full-body circuit', '05:30', 40, 8.0, 'Hard'),
    ('FD858853-40E4-4E49-AA61-15A543C18A75', 'local-user', 'C1', 'Saturday', N'C1: Core + jog/walk intervals', '07:45', 45, 6.0, 'Hard'),
    ('4BB1BB5E-607A-4E5F-A7C0-9957C1BA0C1C', 'local-user', 'Recovery', 'Sunday', N'Recovery: walk + mobility', '06:45', 45, 3.0, 'Recovery')
END;

/* workout_exercise - 26 row(s) */
IF NOT EXISTS (SELECT 1 FROM dbo.workout_exercise WHERE owner_id = N'local-user')
BEGIN
    INSERT INTO workout_exercise (id, owner_id, session_code, exercise, phase1, phase2, phase3, cue, sort_order) VALUES
    ('1B65A1E8-5AB0-469C-89B3-BC51B7E82874', 'local-user', 'U1', N'Push-ups', N'3 x 12-15', N'4 x 15-20', N'4 x 20-25 (feet on chair)', N'Body in a straight line, elbows about 45 degrees from the body, chest to one fist from the floor.', 1),
    ('DD752A14-7778-45E0-AEC2-75D5DDC6723D', 'local-user', 'U1', N'Pike push-ups (shoulders)', N'3 x 6-8', N'3 x 8-10', N'4 x 8-12 (feet on chair)', N'Hips high in an inverted V; lower the top of the head toward the floor.', 2),
    ('001A58DF-16E2-45AB-A338-4CF0367D2FF6', 'local-user', 'U1', N'Chair dips', N'3 x 10-12', N'3 x 12-15', N'4 x 12-15', N'Elbows back, not flared. Feet further out = harder.', 3),
    ('0A85787B-9F12-46F0-9261-7C1FC617765C', 'local-user', 'U1', N'Diamond push-ups', N'2 x 8', N'3 x 8-10', N'3 x 10-12', N'Hands form a diamond under the chest.', 4),
    ('37108C9F-5CE2-4AB8-95CD-CC14CCA4D196', 'local-user', 'U1', N'Plank', N'3 x 30-45 s', N'3 x 45-60 s', N'3 x 60-90 s', N'Squeeze glutes, ribs down.', 5),
    ('01E10B11-A320-4899-A649-E6A5C157E682', 'local-user', 'U1', N'Lying leg raises', N'3 x 10-12', N'3 x 12-15', N'4 x 12-15', N'Lower back stays pressed to the floor.', 6),
    ('F17324CA-10D7-47DD-8A67-83AE52B58F1C', 'local-user', 'L1', N'Squats (3 s down)', N'3 x 20', N'4 x 25', N'4 x 30', N'Weight on mid-foot, chest up, thighs at least parallel, knees over toes.', 1),
    ('CA2F0647-9DB7-4093-B94F-10800FE9FC7F', 'local-user', 'L1', N'Reverse lunges', N'3 x 10/leg', N'3 x 12/leg', N'4 x 12/leg (hold a loaded backpack)', N'Step back, drop the back knee to just above the floor.', 2),
    ('FA619A22-47EE-418D-94A2-1C2C8D565317', 'local-user', 'L1', N'Bulgarian split squat (back foot on chair)', N'2 x 8/leg', N'3 x 10/leg', N'4 x 10-12/leg', N'Biggest muscle-building move of the day. Slow lowering.', 3),
    ('CD19441E-C7A9-48E5-83E5-5553B60762EC', 'local-user', 'L1', N'Glute bridge', N'3 x 15', N'3 x 10/leg (single-leg)', N'4 x 12/leg (single-leg)', N'Squeeze glutes at the top for 1 s.', 4),
    ('73F70468-E97E-4C4C-A4DB-A31DBD0C3FEB', 'local-user', 'L1', N'Calf raises', N'3 x 20', N'4 x 20', N'4 x 15/leg (single-leg)', N'Full range, pause at the top.', 5),
    ('739B3F6F-0E0A-4DC6-BEF7-E3804B29B7E9', 'local-user', 'L1', N'Wall sit', N'2 x 30 s', N'3 x 45 s', N'3 x 60 s', N'Thighs parallel to the floor, back flat on the wall.', 6),
    ('F7A43938-EE22-4949-9FCE-F7CA3858BBCE', 'local-user', 'P1', N'Pull-ups (doorway bar; or slow negatives if you cannot do one yet: jump up, lower in 5 s)', N'4 x 3-5 negatives', N'4 x 3-6 pull-ups', N'4 x 5-8 pull-ups', N'Full hang to chin over the bar.', 1),
    ('09B754ED-5FB7-4EC0-A4F4-46D4F04D36C4', 'local-user', 'P1', N'Inverted rows (under a sturdy table, body straight). No bar: do rows only, 3 x 8-12 / 4 x 10-15 / 4 x 12-20 with feet elevated', N'3 x 8-10', N'3 x 10-12', N'4 x 12-15', N'Pull elbows down and back. Check the table is sturdy.', 2),
    ('E0DEF863-8A2A-4070-B583-6D9CDDC1E1EA', 'local-user', 'P1', N'Superman hold', N'3 x 20 s', N'3 x 30 s', N'3 x 40 s', N'Lift chest and legs, squeeze the back.', 3),
    ('0962B7BA-A632-4001-97BB-0C0B6CFFDEE1', 'local-user', 'P1', N'Reverse snow angels (face down)', N'3 x 12', N'3 x 15', N'4 x 15', N'Slow, arms stay off the floor.', 4),
    ('53CD500F-4FBC-4BF5-85AC-E0B92C1CE39C', 'local-user', 'P1', N'Dead bug', N'3 x 10/side', N'3 x 12/side', N'4 x 12/side', N'Lower back stays flat on the floor.', 5),
    ('72B9AE28-6C6A-41AD-B0B8-44530F554772', 'local-user', 'P1', N'Side plank', N'2 x 20 s/side', N'3 x 30 s/side', N'3 x 45 s/side', N'Hips high, body in one line.', 6),
    ('5E8D25BE-F1AC-4C2D-8FE8-54C9F1CEEAF8', 'local-user', 'F1', N'Work / rest per exercise', N'40 s / 20 s', N'40 s / 20 s', N'45 s / 15 s', N'Do the 6 exercises back to back, then rest.', 1),
    ('4A7D4CB2-89D3-423F-A046-3B1F7B98CC3D', 'local-user', 'F1', N'Rounds', N'3', N'4', N'5', N'Total time stays about 30-35 min including warm-up.', 2),
    ('D584B337-C2CE-4BDD-BD49-1C0BD62A48A6', 'local-user', 'F1', N'Rest between rounds', N'90 s', N'75 s', N'60 s', NULL, 3),
    ('36C98C3A-F065-4F32-BABF-C087238F2EFC', 'local-user', 'F1', N'Exercises', N'Squats, push-ups, mountain climbers, reverse lunges, plank shoulder taps, burpees (from P2)', N'Jump squats replace squats; burpees added', N'Same as P2, faster pace', N'Use step-back burpees if full burpees are too hard.', 4),
    ('1BA3F0C4-127C-4C85-8EE0-A70C238F610F', 'local-user', 'C1', N'Core circuit (60 s rest between rounds)', N'3 rounds', N'3 rounds', N'4 rounds', N'Bicycle crunches 20, leg raises 12, plank 45-60 s, Russian twists 20, hollow hold 20-30 s.', 1),
    ('601F6D25-CBD4-4A04-B584-3D686C32A27E', 'local-user', 'C1', N'Jog / walk (after core)', N'25-30 min brisk walk', N'25-30 min: 2 min jog, 2 min walk', N'25-30 min: 3 min jog, 1 min walk', N'Conversational pace; carry water.', 2),
    ('CF7264C4-C96D-4A5D-A5A1-DD10F9F6A1E0', 'local-user', 'Recovery', N'Brisk walk', N'30-35 min', N'30-35 min', N'30-35 min', N'Comfortable pace, no phone scrolling.', 1),
    ('59CB7A8E-8CE6-4123-AE7D-B08FACCE1BD0', 'local-user', 'Recovery', N'Mobility and stretching (hips, shoulders, spine)', N'10 min', N'10 min', N'10 min', N'Easy yoga-style flow.', 2)
END;

/* meal_plan - 18 row(s) */
IF NOT EXISTS (SELECT 1 FROM dbo.meal_plan WHERE owner_id = N'local-user')
BEGIN
    INSERT INTO meal_plan (id, owner_id, day_type, meal, meal_time, food, notes, kcal, protein, sort_order) VALUES
    ('91C7D7D7-D887-4DA8-BEAB-DEF8B2E6A524', 'local-user', 'TRAINING', N'Pre-workout', N'5:15 AM', N'1 medium banana + 15 g raw or roasted peanuts', N'Fruit cart banana, cheenabadam. Skip on Thu and Sun.', 190, 5, 1),
    ('E5271515-5B93-4940-B724-7E971D4A9B0C', 'local-user', 'TRAINING', N'Breakfast (post-workout)', N'6:50 AM', N'3-egg bhurji (1 tsp oil, onion, tomato, chilli) + 2 atta rotis', N'Fresh local eggs; cook while the cooker runs lunch.', 470, 26, 2),
    ('0BF09311-3356-422B-A539-00FF78E09670', 'local-user', 'REST', N'Breakfast (post-workout)', N'6:50 AM', N'3-egg bhurji (1 tsp oil, onion, tomato, chilli) + 2 atta rotis', N'Fresh local eggs; cook while the cooker runs lunch.', 470, 26, 2),
    ('0BEB1018-7C3B-46B0-A81D-8E9BB0E697B9', 'local-user', 'TRAINING', N'Lunch (office tiffin)', N'1:30 PM', N'1 cup cooked rice (or 2 rotis) + 1 bowl masoor/moong dal + soya chunk curry (40 g dry) + 150 g seasonal sabzi', N'Pack boiling hot in an insulated tiffin; eat within about 6 hours.', 630, 37, 3),
    ('6B7CE568-0255-46FB-B487-79682BD57F0E', 'local-user', 'REST', N'Lunch (office tiffin)', N'1:30 PM', N'1 cup cooked rice (or 2 rotis) + 1 bowl masoor/moong dal + soya chunk curry (40 g dry) + 150 g seasonal sabzi', N'Pack boiling hot in an insulated tiffin; eat within about 6 hours.', 630, 37, 3),
    ('EC3356A0-2654-407A-902B-FE6494EB5B90', 'local-user', 'TRAINING', N'Evening snack (at desk)', N'4:30 PM', N'1 freshly boiled egg + 25 g roasted peanuts', N'Buy the egg hot from the egg cart. Do not carry boiled eggs from the morning.', 230, 14, 4),
    ('510B7225-0F7B-40E5-9E51-D26875E46E45', 'local-user', 'REST', N'Evening snack (at desk)', N'4:30 PM', N'1 freshly boiled egg + 25 g roasted peanuts', N'Buy the egg hot from the egg cart. Do not carry boiled eggs from the morning.', 230, 14, 4),
    ('64E86F59-FC91-4053-88E9-FD508C5E7D91', 'local-user', 'TRAINING', N'Dinner', N'7:10 PM', N'3 fresh rotis + egg curry (2 eggs) or soya curry or fish curry (120 g rui/katla, optional) + 150 g lau/potol sabzi', N'Buy fish fresh on the evening walk. On Thu and Sun: 2 rotis.', 555, 32, 5),
    ('D5A3AA14-5AEF-48D6-BC2A-3DC4B6B4E7CB', 'local-user', 'REST', N'Dinner', N'7:10 PM', N'3 fresh rotis + egg curry (2 eggs) or soya curry or fish curry (120 g rui/katla, optional) + 150 g lau/potol sabzi', N'Buy fish fresh on the evening walk. On Thu and Sun: 2 rotis.', 460, 29, 5),
    ('FF8CDA15-B77B-4F5C-98FE-A34081B4F293', 'local-user', 'TRAINING', N'Post-dinner protein', N'9:45 PM', N'1 scoop whey (about 30 g) in water, or 250 ml boiled packet milk', N'Whey is shelf-stable. Without it, protein falls to about 115 g.', 120, 24, 6),
    ('92970A14-4EDE-4198-ACE8-8D9593ED448C', 'local-user', 'REST', N'Post-dinner protein', N'9:45 PM', N'1 scoop whey (about 30 g) in water, or 250 ml boiled packet milk', N'Whey is shelf-stable. Without it, protein falls to about 115 g.', 120, 24, 6),
    ('E2E16241-A767-428E-8589-3F630BC33DA7', 'local-user', 'MONDAY', N'Pre-departure', N'2:30 AM', N'1 banana + 15 g peanuts + water', N'Eat before leaving; carry a second banana.', 190, 5, 1),
    ('0816A708-F4CF-4AB1-A396-AF8FC19E97B5', 'local-user', 'MONDAY', N'Train breakfast', N'5:45 AM', N'3 eggs (hot boiled or omelette from the pantry/station vendor) + 1 banana', N'Buy hot, eat right away. No boiled eggs carried from home.', 320, 20, 2),
    ('4C7018F4-D489-4F64-ADEE-2C1C4EB280AD', 'local-user', 'MONDAY', N'Train protein', N'7:30 AM', N'1 scoop whey in water (shaker bottle)', N'Shelf-stable. Carry the shaker and scoop.', 120, 24, 3),
    ('7863BDFA-0423-4249-AC2D-BAC22CD4A516', 'local-user', 'MONDAY', N'Lunch (office canteen)', N'1:30 PM', N'Rice + dal + egg or fish curry + sabzi', N'Choose the plainest protein and dal option; skip fried sides.', 650, 36, 4),
    ('10C976C1-B276-4D00-8F84-8EDBCEEFBFBF', 'local-user', 'MONDAY', N'Evening snack', N'4:30 PM', N'25 g roasted peanuts + 30 g roasted chana', N'Eat before the workout.', 230, 14, 5),
    ('88A3AA30-E6CF-468A-BF57-6F82E6CEF6CD', 'local-user', 'MONDAY', N'Pre-workout', N'5:45 PM', N'1 banana', N'Before the 6:15 PM session.', 105, 1, 6),
    ('FD078846-3F1A-4FE6-84D1-3DC579F91705', 'local-user', 'MONDAY', N'Dinner (post-workout)', N'7:10 PM', N'3 fresh rotis + soya chunk curry (40 g dry) + 150 g sabzi', N'One pot, about 30 minutes.', 555, 33, 7)
END;

/* habit_definition - 11 row(s) */
IF NOT EXISTS (SELECT 1 FROM dbo.habit_definition WHERE owner_id = N'local-user')
BEGIN
    INSERT INTO habit_definition (id, owner_id, name, sort_order) VALUES
    ('11B6AE2C-857E-4DBE-BD40-56B908C991DC', 'local-user', N'Woke up on time', 1),
    ('77E7FD72-C665-4DED-8969-748371D95667', 'local-user', N'Workout or recovery session done', 2),
    ('66F2B253-D256-462D-806D-DE09151FF786', 'local-user', N'News and current affairs', 3),
    ('E9810695-89E8-4CC0-96C3-61D19E15180C', 'local-user', N'Exam prep: morning block', 4),
    ('7AE810EA-0CC0-4276-B25E-01DAE0CF0263', 'local-user', N'Exam prep: evening / mock block', 5),
    ('101DA4EB-3466-40B6-8108-CE2C3A3C281F', 'local-user', N'Tech skills block', 6),
    ('6B03820A-AFFE-4D36-A963-162DF8A5A2D4', 'local-user', N'Stock market research', 7),
    ('71E3563B-500C-4AC2-BEB5-785FC5BD6B57', 'local-user', N'Meditation (10 min)', 8),
    ('BB29ACA2-53B3-4F99-8B27-FA05D10D8C2E', 'local-user', N'Daily revision + next-day plan', 9),
    ('822AB59C-BF16-4966-A43F-9AF7BE4C0E71', 'local-user', N'In bed on time', 10),
    ('B1B167CF-DD47-47AB-BDFD-EFA6239384EB', 'local-user', N'Diet on plan (protein target hit)', 11)
END;

/* body_measurement - 1 row(s) */
IF NOT EXISTS (SELECT 1 FROM dbo.body_measurement WHERE owner_id = N'local-user')
BEGIN
    INSERT INTO body_measurement (id, owner_id, measure_date, weight_kg, waist_cm, max_pushups, plank_sec, max_pullups, notes) VALUES
    ('138B78BD-E842-4EE0-8DDA-E3269C5D815A', 'local-user', '2026-10-26', 72, NULL, 30, 30, NULL, N'Week 0 baseline from the workbook')
END;

/* todo_item - 1 row(s) */
IF NOT EXISTS (SELECT 1 FROM dbo.todo_item WHERE owner_id = N'local-user')
BEGIN
    INSERT INTO todo_item (id, owner_id, title, notes, due_date, priority, category, done) VALUES
    ('A4F94C6E-1149-45CD-914E-14002552E4CF', 'local-user', N'Measure waist at navel (baseline for Body Tracker)', N'Same conditions each Sunday morning', '2026-12-06', 'MEDIUM', N'Health', 0)
END;