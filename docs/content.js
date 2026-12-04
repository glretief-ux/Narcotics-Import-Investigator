/* All guide text lives here. Edit freely to match your national law and standing orders. */
window.STAGES=[
{id:'detect',t:'Detection and risk targeting',aim:'Select the right consignment or traveller on lawful, recorded grounds.',
 how:['Review pre-arrival data: manifest, bill of lading or air waybill, advance passenger information, declaration.','Compare indicators in combination. One indicator alone is rarely enough.','Check intelligence and database history for consignee, shipper, agent, traveller and conveyance.','Select non-intrusive inspection first (scanner, detector dog, trace detection), then physical examination.','Record why the target was selected, by whom and when. Protect sources in that record.'],
 check:['Selection grounds written down before examination','Legal power to stop and examine identified','Database and intelligence checks logged','Scan images and dog indications saved','Officer safety and drug-exposure risk assessed'],
 evidence:['Manifest, declaration, transport documents','Risk profile or alert reference','Scanner images and analyst note','Dog handler record'],
 pitfalls:['Grounds reconstructed after the find','Selection based on nationality, ethnicity or appearance','Overwriting original system data']},
{id:'find',t:'First response, search and discovery',aim:'Secure people and the scene, then find and document without contaminating.',
 how:['Make safe: separate persons, control access, use gloves and respiratory protection. Treat unknown powder as potentially potent.','Start a scene log: names, times in and out, actions.','Photograph and video before touching: conveyance, seals, container number, then each step of opening.','Search systematically with two officers; one searches, one records.','Where the law requires, have the person concerned or an independent witness present.','When something is found, stop, photograph in place with scale, record who found it and when.'],
 check:['Scene log opened','Seal numbers recorded before breaking','Photographs before, during and after','Finder, time and exact position recorded','Medical help and naloxone available'],
 evidence:['Scene log','Photographs and video (keep original files)','Sketch plan with measurements','Original seals and packaging'],
 pitfalls:['Cutting packages before photographing','Handling packaging without gloves and losing fingerprints or DNA','Several officers handling the same item']},
{id:'test',t:'Presumptive test, weighing and sampling',aim:'Get a lawful, repeatable first indication and preserve material for the laboratory.',
 how:['A field test is presumptive only. Never describe it as proof of identity.','Test only if trained and permitted; use ventilation. Do not field test where a synthetic opioid risk makes opening unsafe.','Record kit type, lot number, expiry, result and officer.','Weigh on a calibrated scale: record gross weight, and net weight where lawful. Note scale serial and calibration date.','Number every package before removing anything.','Sample according to your laboratory instructions (see UNODC ST/NAR/38, Guidelines on Representative Drug Sampling).'],
 check:['Package count agreed by two officers','Gross weight recorded with scale details','Test kit lot and result recorded','Samples numbered and sealed','Bulk resealed and sealed numbers recorded'],
 evidence:['Weighing record','Field test record and photograph of reaction','Sample list linked to package numbers'],
 pitfalls:['Writing "tested positive for cocaine" instead of "gave a presumptive positive for cocaine"','Net weight estimated','Mixing material between packages']},
{id:'exhibit',t:'Seizure, exhibits and chain of custody',aim:'Show that the item in court is the item found, unchanged or with every change explained.',
 how:['Give each item a unique exhibit number (for example officer initials plus sequence).','Seal in tamper-evident bags; sign across the seal; record seal number.','Issue a seizure notice or receipt as your law requires.','Record every hand-over: from, to, date, time, purpose, seal condition.','Lodge in the exhibit store promptly and record the register number.','Package fingerprints, DNA, documents and devices separately from the drugs.'],
 check:['Every item has a unique number','Every seal number recorded','No unexplained time gap in custody','Seizure receipt issued','Exhibit store entry made'],
 evidence:['Exhibit register','Chain of custody form','Seizure notice','Store register entry'],
 pitfalls:['Item left in a vehicle or office without record','Same exhibit number used twice','Resealing without recording old and new seal numbers']},
{id:'arrest',t:'Arrest, rights and suspect interview',aim:'Act lawfully and obtain a fair, reliable account.',
 how:['Arrest only on the grounds and power your law provides. Record time, place, grounds and words used.','Inform of the reason and rights in a language the person understands: silence, lawyer, interpreter.','Offer consular notification to foreign nationals (Vienna Convention on Consular Relations, art. 36).','Record unsolicited comments exactly, with time; ask the person to sign if your law allows.','Plan the interview: points to prove, possible defences, exhibits to show, order of topics.','Use a non-coercive, information-gathering method (PEACE: Preparation, Engage, Account, Closure, Evaluate). Record audio or video.','Start with open questions, get the full account, lock in detail, then put inconsistencies and evidence.'],
 check:['Grounds of arrest recorded','Rights explained and acknowledged','Lawyer and interpreter requests acted on','Welfare and medical check (including internal concealment risk)','Interview recorded and sealed'],
 evidence:['Arrest record','Rights notice','Interview recording and transcript','Custody record'],
 pitfalls:['Questioning before rights are given','Promises, threats or oppressive length','Friend or colleague used as interpreter','Suspected internal concealment not sent to hospital immediately']},
{id:'invest',t:'Follow-up investigation',aim:'Prove who organised the import, who knew, and who benefits.',
 how:['Open an investigation plan with lines of enquiry, owner and date for each.','Trace documents: order, booking, payment, insurance, agent instructions, delivery address.','Verify companies and persons: registration, address visit, history of similar imports.','Obtain warrants or production orders for phones, accounts, premises and records.','Have devices imaged by a qualified examiner. Isolate phones from networks; do not browse them.','Consider fingerprints and DNA on inner wrapping and documents.','Consider a controlled delivery only with written authority from the competent authority (1988 Convention, art. 11).','Run a parallel financial investigation: assets, payments, laundering, confiscation (art. 5).'],
 check:['Investigation plan written and reviewed','Authorisations on file before each intrusive step','Witness statements obtained','Digital forensic request submitted','Financial investigator engaged'],
 evidence:['Transport and commercial records','Subscriber and call data','Forensic download reports','Bank and company records','CCTV and port or airport access logs'],
 pitfalls:['CCTV overwritten before it is requested','Stopping at the courier','Intrusive measures without authority']},
{id:'lab',t:'Laboratory analysis and expert evidence',aim:'Confirm identity, quantity and, where needed, purity.',
 how:['Submit with a written request stating the questions: substance, controlled status, net weight, purity, linkage between packages.','Deliver sealed; get a signed receipt with seal numbers.','Ask for the certificate or expert report in the form your court accepts.','Check that numbers, weights and dates in the report match your records. Resolve differences in writing.','Arrange return, retention or authorised destruction with samples retained as the law requires.'],
 check:['Submission form complete','Receipt with seal numbers obtained','Report received and cross-checked','Expert availability for trial confirmed'],
 evidence:['Submission and receipt','Analysis certificate','Destruction authority and record'],
 pitfalls:['Weight differences left unexplained','Destruction before authority or disclosure requirements are met']},
{id:'cooperate',t:'International cooperation',aim:'Turn information from abroad into usable evidence.',
 how:['Separate intelligence from evidence. Police-to-police and customs-to-customs information may not be usable in court.','Use mutual legal assistance for evidence (1988 Convention art. 7; UNTOC art. 18).','Send urgent preservation requests for digital data early.','Use your national central bureaus and liaison officers: INTERPOL, WCO RILO network, regional bodies.','Respect handling conditions on every item received.'],
 check:['Spontaneous information sent where permitted','Preservation requests sent','MLA request drafted with prosecutor','Handling codes respected'],
 evidence:['Request and reply log','MLA material with certification','Certified translations'],
 pitfalls:['Putting restricted intelligence in the court file','MLA requested too late for trial']},
{id:'file',t:'Case file and charging',aim:'Give the prosecutor a complete, indexed and honest file.',
 how:['Consult the prosecutor early.','Complete the proof matrix: every element matched to admissible evidence.','Index the file: summary, charges, witness statements, exhibits list, expert reports, interview, custody records.','List unused and potentially exculpatory material and handle disclosure as your law requires.','Write a short neutral case summary with a timeline.'],
 check:['All elements covered in proof matrix','Every exhibit produced by a named witness','All statements signed and dated','Disclosure schedule complete','Foreign-language material translated'],
 evidence:['Case summary and timeline','Witness list','Exhibit list','Disclosure schedule'],
 pitfalls:['Exhibits nobody formally produces','Helpful-to-defence material left out']},
{id:'court',t:'Court preparation and testimony',aim:'Give accurate, calm, impartial evidence.',
 how:['Re-read your own statement and original notes. Do not rehearse evidence with other witnesses.','Confirm exhibits can be brought to court with intact custody records.','Take the oath, address answers to the bench, speak slowly.','Answer only the question asked. Say "I do not know" or "I do not remember" when true.','Ask permission before refreshing memory from notes.','Concede fair points; correct your own mistakes at once.','Do not argue with counsel or give opinions outside your expertise.'],
 check:['Statement and notes reviewed','Exhibits and custody forms located','Prosecutor pre-trial meeting held','Witnesses warned of dates'],
 evidence:['Original notebook','Exhibits','Custody and store registers'],
 pitfalls:['Guessing','Advocating for a conviction','Discussing evidence outside court while still under oath']}
];
window.MATRIX=[
['Substance is a controlled drug','Laboratory certificate or expert evidence; link by exhibit and seal numbers','Field test only; broken custody'],
['Quantity','Calibrated weighing record; laboratory net weight','Gross and net confused'],
['Importation occurred','Transport documents, arrival data, declaration, witness on arrival and unloading','No proof of foreign origin or crossing'],
['Accused is linked to the goods','Possession, ownership, booking, payment, delivery arrangements, fingerprints, DNA, device data','Link rests on a name on a document only'],
['Knowledge and intent','Inferred from objective circumstances (1988 Convention art. 3(3)): concealment, false documents, payments, messages, inconsistent accounts','Innocent-courier or blind-mule defence not tested'],
['Without lawful authority','Statement or certificate from the licensing authority that no permit was held','Assumed, not proved'],
['Procedure was lawful','Grounds, warrants, authorisations, rights records, interview recording','Authority obtained after the act'],
['Continuity','Statements from every person who handled exhibits, plus registers','Missing hand-over']
];
window.TYPES={
 seize:{t:'Seizing officer',p:['Your lawful power and why you examined the consignment or person','What you saw and did, in time order, including seal numbers','Exactly where and how the item was found','Package count, weight and field test (presumptive only)','Exhibit numbers, sealing and who you handed each item to']},
 arrest:{t:'Arresting officer',p:['Grounds for arrest and what you knew at that moment','Time, place and words used','Rights given, language used, replies recorded word for word','Any force used and any injury','Hand-over to custody officer']},
 custody:{t:'Continuity / exhibit officer',p:['Date and time you received each exhibit and from whom','Exhibit and seal numbers and seal condition','Where it was kept and who had access','Date, time and person you handed it to','That you did not open or alter it, or exactly what you did']},
 handler:{t:'Dog handler or scanner analyst',p:['Training, qualification and current certification','Task given and conditions','What the dog did or what the image showed, factually','Limits of the method','Who you informed and when']},
 civilian:{t:'Civilian witness (agent, driver, warehouse staff)',p:['Occupation and role','Documents received, from whom and how','What they personally saw, heard and did','How they know any person named and how they recognise them','Documents produced as exhibits']},
 expert:{t:'Expert / analyst outline',p:['Qualifications and experience','Items received with seal numbers','Methods used and their accreditation','Results and their limits','Items returned or retained']}
};
window.TEMPLATES={
 'Investigation plan':'CASE REFERENCE:\nSIO / LEAD:\nDATE OPENED:\n\nSUMMARY OF WHAT IS KNOWN:\n\nOFFENCES AND ELEMENTS TO PROVE:\n\nLINES OF ENQUIRY (action | owner | due | result):\n1.\n2.\n\nAUTHORITIES REQUIRED:\n\nRISKS (officer safety, flight, loss of data, source protection):\n\nPOSSIBLE DEFENCES AND HOW TO TEST THEM:\n\nREVIEW DATE:',
 'Seizure record':'CASE REFERENCE:\nDATE AND TIME:\nPLACE:\nLEGAL POWER:\nPERSON / CONSIGNEE:\nCONVEYANCE / CONTAINER / AWB:\nSEAL NUMBERS FOUND:\nSEARCHING OFFICER:\nRECORDING OFFICER:\nWITNESSES PRESENT:\n\nITEMS (exhibit no | description | where found | gross weight | new seal no):\n\nPRESUMPTIVE TEST (kit, lot, expiry, result):\n\nSignatures:',
 'Interview plan':'CASE REFERENCE:\nSUSPECT:\nINTERVIEWERS:\nINTERPRETER:\nLAWYER:\n\nOBJECTIVES / POINTS TO PROVE:\n\nTOPICS IN ORDER (background, travel or order, knowledge of goods, documents, money, phones, other persons):\n\nOPEN QUESTIONS:\n- Tell me everything about how this shipment or journey came about.\n- Describe what happened from ... to ...\n- Explain your connection with ...\n\nEXHIBITS TO PUT, AND WHEN:\n\nLIKELY DEFENCES AND QUESTIONS THAT TEST THEM:\n\nWELFARE AND BREAK TIMES:',
 'Laboratory submission':'CASE REFERENCE:\nOFFICER AND CONTACT:\nCOURT DATE (if known):\n\nITEMS (exhibit no | seal no | description | gross weight):\n\nQUESTIONS:\n1. Identify any controlled substance.\n2. State net weight.\n3. State purity, if required.\n4. Compare packages, if required.\n\nHAZARDS:\n\nDELIVERED BY / DATE / TIME:\nRECEIVED BY / SEAL CONDITION:',
 'Prosecution file index':'1. Case summary and timeline\n2. Charge sheet\n3. Proof matrix\n4. Witness list and statements\n5. Exhibit list and chain of custody\n6. Laboratory and expert reports\n7. Arrest, rights and custody records\n8. Interview recordings and transcripts\n9. Authorisations and warrants\n10. Digital and financial reports\n11. Foreign evidence and translations\n12. Disclosure schedule'
};
window.REFS=[
['Single Convention on Narcotic Drugs, 1961, as amended','Defines and schedules narcotic drugs.'],
['Convention on Psychotropic Substances, 1971','Defines and schedules psychotropic substances.'],
['UN Convention against Illicit Traffic, 1988','Art. 3 offences, art. 5 confiscation, art. 6 extradition, art. 7 mutual legal assistance, art. 11 controlled delivery, art. 12 precursors.'],
['UN Convention against Transnational Organized Crime','Art. 18 mutual legal assistance, art. 20 special investigative techniques.'],
['Vienna Convention on Consular Relations','Art. 36 consular notification.'],
['International Covenant on Civil and Political Rights','Arts. 9 and 14: liberty and fair trial.'],
['UNODC ST/NAR/38','Guidelines on Representative Drug Sampling.'],
['UNODC ST/NAR/13/Rev.1','Rapid testing methods of drugs of abuse (field testing manual).']
];
window.ZALAW=[
['Police powers',[
['South African Police Service Act 68 of 1995',['s 13: powers, duties and functions of members.','s 13(6): search without warrant for border control, within 10 km or any reasonable distance of a border or territorial waters, and at airports.','s 13(7): cordon and search under written authorisation. s 13(7)(c) was declared unconstitutional (confirmed by the Constitutional Court, [2021] ZACC 37).','s 13(8): roadblocks and checkpoints under written authorisation.','An amendment Bill (B18-2026) was introduced in 2026; check its status.'],'https://www.gov.za/documents/south-african-police-service-act'],
['Criminal Procedure Act 51 of 1977',['Search and seizure (ss 19 to 36), arrest (ss 39 to 53), traps and undercover operations (s 252A), documentary and expert evidence (ss 212 and 236).']]
]],
['Narcotics legislation',[
['Drugs and Drug Trafficking Act 140 of 1992',['"Deal in" (s 1) includes any act connected with importation, transshipment and exportation.','s 3: scheduled (precursor) substances. s 4: use and possession. s 5: dealing. s 13: offences. s 17: penalties.','s 11: police powers. s 11(1)(a) and (g) were declared invalid (Minister of Police v Kunjana, 2016). Do not rely on them.','s 18: sample presumption.','s 20: possession presumption is invalid (S v Mello, 1998).','s 21: do not rely on a dealing presumption without checking it. Several have been struck down, including s 21(1)(a)(i) and s 21(1)(c).'],'https://www.saflii.org/za/legis/consol_act/dadta1992240/'],
['Drugs and Drug Trafficking Amendment Act 14 of 2022',['Repealed s 63 and replaced Schedules 1 and 2, in force 14 December 2022.','Background: Smit v Minister of Justice [2020] ZACC 29. Check which schedule applied on the offence date.'],'https://www.saflii.org/za/legis/num_act/dadtaa14o2022339.pdf'],
['Medicines and Related Substances Act 101 of 1965',['Controls scheduled substances, including permits to import or export specified Schedule 5 to 8 substances (administered by SAHPRA).'],'https://www.sahpra.org.za/wp-content/uploads/2020/01/0e4f517c5.01_Import_and_Export_May03_v1_1.pdf'],
['Cannabis for Private Purposes Act 7 of 2024',['Assented to in May 2024. Reported as not yet commenced as of September 2026; check for a proclamation.','Draft regulations were published for comment in February 2026.','The 2018 Constitutional Court ruling protects private adult use and cultivation. It does not permit dealing or importation.'],'https://www.justice.gov.za/m_statements/2026/20260203-CannabisDraftRegulations-Min.html'],
['Criminal Law Amendment Act 105 of 1997',['Minimum sentences for certain serious drug dealing offences (s 51 and Schedule 2).']],
['Prevention of and Treatment for Substance Abuse Act 70 of 2008',['Treatment and prevention framework.']]
]],
['Customs and border',[
['Customs and Excise Act 91 of 1964',['s 113: prohibitions and restrictions on imports. Also use the customs search, detention and seizure powers and penalty provisions.','SARS administers customs.'],'https://www.sars.gov.za/customs-and-excise/legislative-framework/'],
['Customs Control Act 31 of 2014',['Not yet in operation; commencement is by later date or proclamation.'],'https://www.sars.gov.za/legal-counsel/primary-legislation/acts-administered-by-the-commissioner/'],
['Border Management Authority Act 2 of 2020',['Border law enforcement powers, including search and seizure (see s 19). Customs functions remain with SARS.'],'https://www.bma.gov.za/?page_id=11186']
]],
['Investigation, money and evidence',[
['Prevention of Organised Crime Act 121 of 1998',['Racketeering, money laundering, criminal gang offences, confiscation and forfeiture.']],
['Financial Intelligence Centre Act 38 of 2001',['Reporting duties and financial intelligence.']],
['Regulation of Interception of Communications Act 70 of 2002 (RICA)',['Interception and communication-related information. Check the later amendments.']],
['Cybercrimes Act 19 of 2020',['Search, access and seizure of computer data; preservation of evidence.']],
['Electronic Communications and Transactions Act 25 of 2002',['s 15: admissibility and weight of data messages.']],
['Law of Evidence Amendment Act 45 of 1988',['s 3: hearsay evidence.']],
['Justices of the Peace and Commissioners of Oaths Act 16 of 1963',['Administering the oath or affirmation on statements; follow its regulations.']],
['International Co-operation in Criminal Matters Act 75 of 1996',['Mutual legal assistance.']],
['Extradition Act 67 of 1962',['Surrender of wanted persons.']],
['Protection of Personal Information Act 4 of 2013',['Handling of personal information.']],
['Constitution of the Republic of South Africa, 1996',['s 12 freedom and security, s 14 privacy, s 35 rights of arrested, detained and accused persons.']]
]]
];
window.ZAEV=[
['1. Seizure and receipt (NI 8 of 2017, para 6)',['Record the exhibit in your pocket book.','Issue a SAPS 13(b) receipt to the person it was taken from.','Attach a SAPS 13(a) label and hand it in at the community service centre without delay.','If you are not the investigating officer, note it in the SAPS 5 and make a seizure affidavit.'],'https://prinslooguns.org.za/wp-content/uploads/2023/05/AK18-SAPS-National-Instruction-8-of-2017-Property-and-Exhibit-Management-v2.pdf'],
['2. Registers and transfers (paras 6, 7, 11 and 13)',['Enter the exhibit in the SAPS 13 Property Register and record the SAPS 13 number in the docket.','Transfers between stations or stores use the SAPS 13(g).','For court: on the prosecutor\'s J 112 request, the SAPS 43 register is used to take the exhibit to the exhibit clerk.','Outstanding register entries are checked monthly by an inspecting official.'],'https://prinslooguns.org.za/wp-content/uploads/2023/05/AK18-SAPS-National-Instruction-8-of-2017-Property-and-Exhibit-Management-v2.pdf'],
['3. Drug-specific rules (para 14(8))',['Seal drugs separately for each case in a Forensic Evidence Collection Bag marked with station, CAS number and SAPS 13 number.','Weigh and seal in the presence of the suspect or accused; endorse the weight in column 3 of the SAPS 13.','Store drugs separately in a lockable steel cabinet, trunk, safe or strong room with one key holder (large quantities of dagga and khat are excepted).','Drugs other than dagga and khat go to the Forensic Science Laboratory for analysis and destruction.','Khat is refrigerated; with a docket it goes to the laboratory within 48 hours.','Only samples of large quantities go to the laboratory. Dagga goes only on specific request of the prosecutor.'],'https://prinslooguns.org.za/wp-content/uploads/2023/05/AK18-SAPS-National-Instruction-8-of-2017-Property-and-Exhibit-Management-v2.pdf'],
['4. Criminal Procedure Act: custody and disposal (ss 30 to 35)',['s 30: after seizure, perishables may be disposed of and property suspected stolen may be returned with consent; otherwise mark the article distinctively and keep it in police or other suitable custody.','s 31: disposal where no proceedings are instituted or the article is not required.','s 32: disposal where an admission of guilt fine is paid.','s 33: transfer of the article to court for trial.','ss 34 and 35: court orders on disposal and forfeiture.'],'https://www.acts.co.za/criminal-procedure/30__disposal_by_police_official_of_'],
['5. Proof by affidavit (CPA s 212)',['s 212(4): scientific findings by a qualifying person, as prima facie proof (a certificate may replace the affidavit for chemistry).','s 212(6): finding or handling of fingerprints, bodily samples and crime scene samples.','s 212(8): receipt, custody, packing, marking, delivery and despatch, the usual way to prove the chain.','A good chain affidavit states who you are, your role, the item and seal number, from whom and when received, its condition, and to whom and when delivered.','Where continuity is disputed, be ready to lead oral evidence.'],'https://www.acts.co.za/criminal-procedure/212__proof_of_certain_facts_by_'],
['6. Case law to read',['S v Du Preez [2023] ZANWHC 197: drug conviction on a guilty plea set aside where section 212(4) and (8)(a) affidavits were absent.','S v Makhubo [2023] ZAFSHC 185: section 212 chain upheld; minor delivery discrepancies did not automatically destroy it (DNA case).','Officila v S [2021] ZAGPPHC 244: chain of custody in dispute where the prosecution led evidence instead of using section 212.','Read each judgment in full before citing it.'],'https://www.saflii.org/za/cases/ZANWHC/2023/197.pdf'],
['7. Unlawfully obtained evidence (Constitution s 35(5))',['Evidence obtained in breach of the Bill of Rights must be excluded if admitting it would make the trial unfair or harm the administration of justice.','Exclusion is not automatic. Record your grounds, authority and rights warnings.'],'https://www.supremecourtofappeal.org.za/images/SCA2025-67ms.pdf'],
['8. Electronic evidence',['Electronic Communications and Transactions Act 25 of 2002, s 15, and Cybercrimes Act 19 of 2020.','Keep original data, record hash values and every person who handled the device.']]
];
window.ZACHK=['Pocket book entry made','SAPS 13(b) receipt issued','SAPS 13(a) label attached','Entered in SAPS 13 and number in docket','Drugs weighed and sealed in presence of suspect; weight in column 3','Forensic bag marked with station, CAS and SAPS 13 numbers','Seizure affidavit made','Delivered to laboratory with seal numbers recorded','Section 212(4) and 212(8) affidavits in docket','Disposal or destruction authority on file'];
