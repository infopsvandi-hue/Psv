import { Rule } from '../types';

export const rules: Rule[] = [
  // Preliminary & Interpretation
  {
    id: 'r-1-1',
    order: 1,
    ruleNumber: 1,
    title: 'Citation',
    content:
      'These Rules may be cited as the High Court Rules of Sierra Leone. They govern civil procedure in the High Court of Sierra Leone and apply to all civil proceedings commenced in or transferred to the High Court.',
    category: { id: 'preliminary', name: 'Preliminary & Interpretation', order: 1, description: '', icon: 'book-open' },
  },
  {
    id: 'r-1-2',
    order: 1,
    ruleNumber: 2,
    title: 'Commencement',
    content:
      'These Rules shall come into force on the date appointed by the Chief Justice by notice in the Sierra Leone Gazette. Any rules of court in force immediately before the commencement of these Rules shall cease to have effect.',
    category: { id: 'preliminary', name: 'Preliminary & Interpretation', order: 1, description: '', icon: 'book-open' },
  },
  {
    id: 'r-1-3',
    order: 1,
    ruleNumber: 3,
    title: 'Interpretation',
    content:
      'In these Rules, unless the context otherwise requires: "Court" means the High Court of Sierra Leone; "Judge" means a Judge of the High Court; "Registrar" means the Master and Registrar of the High Court; "Legal practitioner" means a person entitled to practise as a barrister and solicitor in Sierra Leone; "Party" includes every person served with notice of or attending any proceeding.',
    category: { id: 'preliminary', name: 'Preliminary & Interpretation', order: 1, description: '', icon: 'book-open' },
  },
  {
    id: 'r-1-4',
    order: 1,
    ruleNumber: 4,
    title: 'Overriding Objective',
    content:
      'The overriding objective of these Rules is to enable the Court to deal with cases justly. Dealing with a case justly includes: (a) ensuring that the parties are on an equal footing; (b) saving expense; (c) dealing with the case in ways which are proportionate to the amount of money involved, the importance of the case, the complexity of the issues, and the financial position of each party; (d) ensuring that it is dealt with expeditiously and fairly; and (e) allotting to it an appropriate share of the Court\'s resources.',
    category: { id: 'preliminary', name: 'Preliminary & Interpretation', order: 1, description: '', icon: 'book-open' },
  },
  {
    id: 'r-1-5',
    order: 1,
    ruleNumber: 5,
    title: 'Application of Rules',
    content:
      'These Rules apply to all civil proceedings in the High Court, including proceedings transferred from subordinate courts. Where no provision is made by these Rules, the practice and procedure shall be determined by the Court with reference to the overriding objective.',
    category: { id: 'preliminary', name: 'Preliminary & Interpretation', order: 1, description: '', icon: 'book-open' },
  },

  // Writs & Service
  {
    id: 'r-2-1',
    order: 2,
    ruleNumber: 1,
    title: 'Writ of Summons',
    content:
      'Every action in the High Court shall be commenced by a writ of summons unless otherwise provided by these Rules or any other enactment. The writ shall be in the prescribed form and shall be prepared by the plaintiff or their legal practitioner.',
    category: { id: 'writs-service', name: 'Writs & Service', order: 2, description: '', icon: 'file-text' },
  },
  {
    id: 'r-2-2',
    order: 2,
    ruleNumber: 2,
    title: 'Originating Summons',
    content:
      'Where by these Rules or by any enactment proceedings may be begun by originating summons, the summons shall be issued out of the Registry and shall state the questions on which the applicant seeks the determination of the Court or the relief or remedy claimed.',
    category: { id: 'writs-service', name: 'Writs & Service', order: 2, description: '', icon: 'file-text' },
  },
  {
    id: 'r-2-3',
    order: 2,
    ruleNumber: 3,
    title: 'Originating Motion',
    content:
      'Where by these Rules or any enactment an application to the Court is required or authorized to be made by motion, the motion shall be made by filing a notice of motion stating the relief sought and the grounds upon which it is made.',
    category: { id: 'writs-service', name: 'Writs & Service', order: 2, description: '', icon: 'file-text' },
  },
  {
    id: 'r-2-4',
    order: 2,
    ruleNumber: 4,
    title: 'Issuance of Writ',
    content:
      'A writ of summons shall be issued by being sealed with the seal of the Court. Before a writ is issued, the plaintiff shall file a copy of the writ in the Registry. The Registrar shall assign a serial number to each writ issued.',
    category: { id: 'writs-service', name: 'Writs & Service', order: 2, description: '', icon: 'file-text' },
  },
  {
    id: 'r-2-5',
    order: 2,
    ruleNumber: 5,
    title: 'Duration and Renewal of Writ',
    content:
      'A writ of summons shall be valid for service for twelve months from the date of issue. The Court may, on application made before the expiry of the writ, extend the validity of the writ for a further period of twelve months at a time.',
    category: { id: 'writs-service', name: 'Writs & Service', order: 2, description: '', icon: 'file-text' },
  },
  {
    id: 'r-2-6',
    order: 2,
    ruleNumber: 6,
    title: 'Personal Service',
    content:
      'Personal service of a writ or other document shall be effected by leaving a copy of the document with the person to be served. Where the person to be served is a body corporate, service may be effected by leaving the document at or sending it by registered post to the registered or principal office of the body corporate.',
    category: { id: 'writs-service', name: 'Writs & Service', order: 2, description: '', icon: 'file-text' },
  },
  {
    id: 'r-2-7',
    order: 2,
    ruleNumber: 7,
    title: 'Substituted Service',
    content:
      'Where it appears to the Court that it is impracticable for any reason to serve a document personally, the Court may make an order for substituted service of the document by such method as the Court thinks fit, including service by advertisement in a newspaper circulating in Sierra Leone.',
    category: { id: 'writs-service', name: 'Writs & Service', order: 2, description: '', icon: 'file-text' },
  },

  // Parties & Pleadings
  {
    id: 'r-3-1',
    order: 3,
    ruleNumber: 1,
    title: 'Joinder of Parties',
    content:
      'All persons may be joined in one action as plaintiffs in whom the right to relief is alleged to exist jointly, severally, or in the alternative. All persons may be joined as defendants against whom the right to relief is alleged to exist, whether jointly, severally, or in the alternative.',
    category: { id: 'parties-pleadings', name: 'Parties & Pleadings', order: 3, description: '', icon: 'users' },
  },
  {
    id: 'r-3-2',
    order: 3,
    ruleNumber: 2,
    title: 'Misjoinder and Non-joinder',
    content:
      'No cause or matter shall be defeated by reason of the misjoinder or non-joinder of parties. The Court may order that a person who has been improperly joined as a party be struck out, and may order that any person who ought to have been joined or whose presence is necessary to effectually adjudicate upon the questions involved be added as a party.',
    category: { id: 'parties-pleadings', name: 'Parties & Pleadings', order: 3, description: '', icon: 'users' },
  },
  {
    id: 'r-3-3',
    order: 3,
    ruleNumber: 3,
    title: 'Statement of Claim',
    content:
      'The plaintiff shall serve a statement of claim on the defendant either with the writ or within fourteen days after the defendant enters an appearance. The statement of claim shall contain a concise statement of the material facts on which the plaintiff relies, but not the evidence by which those facts are to be proved.',
    category: { id: 'parties-pleadings', name: 'Parties & Pleadings', order: 3, description: '', icon: 'users' },
  },
  {
    id: 'r-3-4',
    order: 3,
    ruleNumber: 4,
    title: 'Defence and Counterclaim',
    content:
      'A defendant who wishes to defend the action shall serve a defence on the plaintiff within fourteen days after service of the statement of claim. A defendant may include in the defence a counterclaim against the plaintiff. The defence must specifically deal with each allegation of fact in the statement of claim.',
    category: { id: 'parties-pleadings', name: 'Parties & Pleadings', order: 3, description: '', icon: 'users' },
  },
  {
    id: 'r-3-5',
    order: 3,
    ruleNumber: 5,
    title: 'Amendment of Pleadings',
    content:
      'A party may amend his pleading once without leave of the Court at any time before the close of pleadings. After the close of pleadings, a party may amend his pleading only with the leave of the Court. An application for leave to amend shall be supported by an affidavit showing the proposed amendment and the reasons for the amendment.',
    category: { id: 'parties-pleadings', name: 'Parties & Pleadings', order: 3, description: '', icon: 'users' },
  },

  // Appearance & Default
  {
    id: 'r-4-1',
    order: 4,
    ruleNumber: 1,
    title: 'Entry of Appearance',
    content:
      'A defendant who is served with a writ of summons and who wishes to contest the proceedings shall enter an appearance within eight days after service of the writ. An appearance shall be entered by filing a memorandum of appearance in the prescribed form in the Registry.',
    category: { id: 'appearance-default', name: 'Appearance & Default', order: 4, description: '', icon: 'log-in' },
  },
  {
    id: 'r-4-2',
    order: 4,
    ruleNumber: 2,
    title: 'Conditional Appearance',
    content:
      'A defendant who wishes to dispute the jurisdiction of the Court may enter a conditional appearance. A conditional appearance shall state that it is entered under protest and without prejudice to the right of the defendant to dispute the jurisdiction of the Court.',
    category: { id: 'appearance-default', name: 'Appearance & Default', order: 4, description: '', icon: 'log-in' },
  },
  {
    id: 'r-4-3',
    order: 4,
    ruleNumber: 3,
    title: 'Default of Appearance',
    content:
      'Where a defendant fails to enter an appearance within the time prescribed, the plaintiff may apply for judgment in default of appearance. In an action for a liquidated demand, the plaintiff may enter final judgment for the amount claimed plus costs. In other actions, the plaintiff may apply to the Court for judgment.',
    category: { id: 'appearance-default', name: 'Appearance & Default', order: 4, description: '', icon: 'log-in' },
  },
  {
    id: 'r-4-4',
    order: 4,
    ruleNumber: 4,
    title: 'Setting Aside Default Judgment',
    content:
      'The Court may, on such terms as it thinks just, set aside or vary any judgment entered in default of appearance or defence. An application to set aside a default judgment must be supported by an affidavit showing a meritorious defence and a reasonable explanation for the default.',
    category: { id: 'appearance-default', name: 'Appearance & Default', order: 4, description: '', icon: 'log-in' },
  },

  // Interlocutory Proceedings
  {
    id: 'r-5-1',
    order: 5,
    ruleNumber: 1,
    title: 'Interlocutory Applications',
    content:
      'Every interlocutory application shall be made by summons or motion. An application by summons shall be made by filing a summons in the Registry. An application by motion shall be made by filing a notice of motion and shall be supported by an affidavit.',
    category: { id: 'interlocutory', name: 'Interlocutory Proceedings', order: 5, description: '', icon: 'clock' },
  },
  {
    id: 'r-5-2',
    order: 5,
    ruleNumber: 2,
    title: 'Interim Injunctions',
    content:
      'The Court may grant an interim injunction where it appears to the Court that it is just and convenient to do so. The applicant must show: (a) there is a serious question to be tried; (b) damages would not be an adequate remedy; and (c) the balance of convenience favors granting the injunction. The applicant may be required to give an undertaking as to damages.',
    category: { id: 'interlocutory', name: 'Interlocutory Proceedings', order: 5, description: '', icon: 'clock' },
  },
  {
    id: 'r-5-3',
    order: 5,
    ruleNumber: 3,
    title: 'Security for Costs',
    content:
      'Where a plaintiff is ordinarily resident out of the jurisdiction, the Court may order the plaintiff to give security for the defendant\'s costs of the action. The application shall be made by summons supported by an affidavit. If the plaintiff fails to provide security within the time ordered, the action may be dismissed.',
    category: { id: 'interlocutory', name: 'Interlocutory Proceedings', order: 5, description: '', icon: 'clock' },
  },
  {
    id: 'r-5-4',
    order: 5,
    ruleNumber: 4,
    title: 'Summary Judgment',
    content:
      'Where a plaintiff has served a statement of claim and the defendant has entered an appearance, the plaintiff may apply for summary judgment on the ground that the defendant has no defence to the claim. The application shall be supported by an affidavit verifying the facts and stating the deponent\'s belief that there is no defence. The Court may give judgment unless the defendant shows that there is a triable issue.',
    category: { id: 'interlocutory', name: 'Interlocutory Proceedings', order: 5, description: '', icon: 'clock' },
  },
  {
    id: 'r-5-5',
    order: 5,
    ruleNumber: 5,
    title: 'Striking Out Pleadings',
    content:
      'The Court may at any stage of the proceedings order any pleading to be struck out on the ground that: (a) it discloses no reasonable cause of action or defence; (b) it is scandalous, frivolous, or vexatious; (c) it may prejudice, embarrass, or delay the fair trial of the action; or (d) it is an abuse of the process of the Court.',
    category: { id: 'interlocutory', name: 'Interlocutory Proceedings', order: 5, description: '', icon: 'clock' },
  },

  // Discovery & Evidence
  {
    id: 'r-6-1',
    order: 6,
    ruleNumber: 1,
    title: 'Discovery of Documents',
    content:
      'After the close of pleadings, any party may serve on any other party a notice requiring that party to make discovery of documents. The party served shall within fourteen days make and file a list of documents which are or have been in the party\'s possession, custody, or power, relating to any matter in question in the action.',
    category: { id: 'discovery-evidence', name: 'Discovery & Evidence', order: 6, description: '', icon: 'search' },
  },
  {
    id: 'r-6-2',
    order: 6,
    ruleNumber: 2,
    title: 'Inspection of Documents',
    content:
      'A party who has served a list of documents must allow any other party to inspect the documents referred to in the list (other than those for which privilege is claimed) and to take copies thereof. Inspection shall take place at a time and place agreed between the parties or fixed by the Court.',
    category: { id: 'discovery-evidence', name: 'Discovery & Evidence', order: 6, description: '', icon: 'search' },
  },
  {
    id: 'r-6-3',
    order: 6,
    ruleNumber: 3,
    title: 'Interrogatories',
    content:
      'A party may, with leave of the Court, serve on any other party interrogatories in writing relating to any matter in question in the action. Interrogatories must be answered by affidavit within fourteen days of service. A party may object to answering any interrogatory on the ground that it is scandalous, irrelevant, or oppressive.',
    category: { id: 'discovery-evidence', name: 'Discovery & Evidence', order: 6, description: '', icon: 'search' },
  },
  {
    id: 'r-6-4',
    order: 6,
    ruleNumber: 4,
    title: 'Admissions',
    content:
      'A party may at any time serve on any other party a notice to admit facts or documents. If the party served fails to admit the facts or documents within fourteen days, the costs of proving such facts or documents shall be borne by the party failing to admit, unless the Court otherwise orders.',
    category: { id: 'discovery-evidence', name: 'Discovery & Evidence', order: 6, description: '', icon: 'search' },
  },
  {
    id: 'r-6-5',
    order: 6,
    ruleNumber: 5,
    title: 'Affidavit Evidence',
    content:
      'An affidavit may contain only such facts as the deponent is able to prove of his own knowledge, except on interlocutory applications where the affidavit may contain statements of information and belief with the sources and grounds thereof. Every affidavit shall be sworn before a Commissioner for Oaths or other person authorized to administer oaths.',
    category: { id: 'discovery-evidence', name: 'Discovery & Evidence', order: 6, description: '', icon: 'search' },
  },

  // Trial & Judgment
  {
    id: 'r-7-1',
    order: 7,
    ruleNumber: 1,
    title: 'Setting Down for Trial',
    content:
      'When the pleadings are closed and discovery completed, either party may set the action down for trial by filing a notice of trial in the Registry. The notice shall state whether the trial is to be with or without a jury and the estimated duration of the trial.',
    category: { id: 'trial-judgment', name: 'Trial & Judgment', order: 7, description: '', icon: 'award' },
  },
  {
    id: 'r-7-2',
    order: 7,
    ruleNumber: 2,
    title: 'Trial Procedure',
    content:
      'At the trial, the party on whom the burden of proof lies shall begin by opening their case and calling their witnesses. After examination-in-chief, each witness may be cross-examined by the opposing party and re-examined by the party calling them. The Court may put questions to any witness at any stage of the trial.',
    category: { id: 'trial-judgment', name: 'Trial & Judgment', order: 7, description: '', icon: 'award' },
  },
  {
    id: 'r-7-3',
    order: 7,
    ruleNumber: 3,
    title: 'Judgment',
    content:
      'The Court shall, after hearing the evidence and submissions of the parties, deliver judgment. Judgment may be delivered immediately after the close of the case or may be reserved. A reserved judgment shall be delivered within ninety days of the close of the case. Every judgment shall contain a concise statement of the facts found and the reasons for the decision.',
    category: { id: 'trial-judgment', name: 'Trial & Judgment', order: 7, description: '', icon: 'award' },
  },
  {
    id: 'r-7-4',
    order: 7,
    ruleNumber: 4,
    title: 'Consent Judgment',
    content:
      'Where the parties agree on the terms of a judgment or order, the Court may make a consent judgment or order without a hearing. A consent judgment shall be signed by the legal practitioners for all parties or by the parties in person if unrepresented.',
    category: { id: 'trial-judgment', name: 'Trial & Judgment', order: 7, description: '', icon: 'award' },
  },

  // Appeals & Enforcement
  {
    id: 'r-8-1',
    order: 8,
    ruleNumber: 1,
    title: 'Appeals from Registrar',
    content:
      'An appeal shall lie from any judgment, order, or decision of the Registrar to a Judge in Chambers. The appeal shall be by way of rehearing and shall be brought within seven days of the judgment, order, or decision appealed against.',
    category: { id: 'appeals-enforcement', name: 'Appeals & Enforcement', order: 8, description: '', icon: 'shield' },
  },
  {
    id: 'r-8-2',
    order: 8,
    ruleNumber: 2,
    title: 'Execution of Judgments',
    content:
      'A judgment for the payment of money may be enforced by: (a) writ of fieri facias; (b) garnishee proceedings; (c) a charging order; (d) the appointment of a receiver; or (e) committal. A judgment or order for possession of land may be enforced by writ of possession.',
    category: { id: 'appeals-enforcement', name: 'Appeals & Enforcement', order: 8, description: '', icon: 'shield' },
  },
  {
    id: 'r-8-3',
    order: 8,
    ruleNumber: 3,
    title: 'Writ of Fieri Facias',
    content:
      'A writ of fieri facias shall be directed to the Sheriff commanding him to levy the amount of the judgment debt, interest, and costs on the goods and chattels of the judgment debtor. The writ shall not be issued until after the expiry of the time allowed for the judgment debtor to satisfy the judgment.',
    category: { id: 'appeals-enforcement', name: 'Appeals & Enforcement', order: 8, description: '', icon: 'shield' },
  },
  {
    id: 'r-8-4',
    order: 8,
    ruleNumber: 4,
    title: 'Garnishee Proceedings',
    content:
      'Where a judgment debtor is owed money by a third party (the garnishee), the judgment creditor may apply for a garnishee order attaching the debt due from the garnishee to the judgment debtor. The application shall be made ex parte and supported by an affidavit.',
    category: { id: 'appeals-enforcement', name: 'Appeals & Enforcement', order: 8, description: '', icon: 'shield' },
  },

  // Special Proceedings
  {
    id: 'r-9-1',
    order: 9,
    ruleNumber: 1,
    title: 'Judicial Review',
    content:
      'An application for judicial review shall be made by originating motion to the High Court. Leave to apply for judicial review must first be obtained from the Court. The application for leave shall be made ex parte and shall set out the relief sought, the grounds on which it is sought, and the facts relied upon.',
    category: { id: 'special-proceedings', name: 'Special Proceedings', order: 9, description: '', icon: 'star' },
  },
  {
    id: 'r-9-2',
    order: 9,
    ruleNumber: 2,
    title: 'Habeas Corpus',
    content:
      'An application for a writ of habeas corpus shall be made by motion to the High Court. The application shall be supported by an affidavit showing that the person in whose behalf the application is made is being unlawfully detained. The writ shall be directed to the person having custody of the detained person.',
    category: { id: 'special-proceedings', name: 'Special Proceedings', order: 9, description: '', icon: 'star' },
  },
  {
    id: 'r-9-3',
    order: 9,
    ruleNumber: 3,
    title: 'Probate and Administration',
    content:
      'An application for a grant of probate or letters of administration shall be made by petition to the High Court. The petition shall be accompanied by the death certificate, the original will (if any), an inventory of the estate, and an affidavit of the petitioner. The Registrar shall issue the grant after being satisfied that all requirements are met.',
    category: { id: 'special-proceedings', name: 'Special Proceedings', order: 9, description: '', icon: 'star' },
  },
  {
    id: 'r-9-4',
    order: 9,
    ruleNumber: 4,
    title: 'Fundamental Rights Enforcement',
    content:
      'Any person who alleges that any of the fundamental rights provisions of the Constitution have been, are being, or are likely to be contravened in relation to him may apply to the High Court for redress. The application shall be by motion and shall be given priority in hearing.',
    category: { id: 'special-proceedings', name: 'Special Proceedings', order: 9, description: '', icon: 'star' },
  },

  // Costs & Fees
  {
    id: 'r-10-1',
    order: 10,
    ruleNumber: 1,
    title: 'General Rule as to Costs',
    content:
      'The costs of and incidental to all proceedings shall be in the discretion of the Court. The general rule is that the unsuccessful party shall pay the costs of the successful party, but the Court may make a different order if it considers it just to do so.',
    category: { id: 'costs-fees', name: 'Costs & Fees', order: 10, description: '', icon: 'dollar-sign' },
  },
  {
    id: 'r-10-2',
    order: 10,
    ruleNumber: 2,
    title: 'Taxation of Costs',
    content:
      'Where costs are to be taxed, the party entitled to costs shall file a bill of costs in the Registry. The bill shall be taxed by the Registrar. Any party dissatisfied with the taxation may apply to a Judge for a review of the taxation within seven days.',
    category: { id: 'costs-fees', name: 'Costs & Fees', order: 10, description: '', icon: 'dollar-sign' },
  },
  {
    id: 'r-10-3',
    order: 10,
    ruleNumber: 3,
    title: 'Court Fees',
    content:
      'The fees payable in respect of proceedings in the High Court shall be as prescribed in the Schedule of Fees. No document shall be filed or issued by the Registry unless the prescribed fee has been paid. The Court may, in cases of hardship, waive or defer payment of any fee.',
    category: { id: 'costs-fees', name: 'Costs & Fees', order: 10, description: '', icon: 'dollar-sign' },
  },
  {
    id: 'r-10-4',
    order: 10,
    ruleNumber: 4,
    title: 'Solicitor and Client Costs',
    content:
      'A legal practitioner may recover from his client costs for work done in any cause or matter. Where a client disputes the amount claimed, the legal practitioner or the client may apply to the Registrar for taxation of the solicitor and client costs. The Registrar shall ensure that the costs charged are fair and reasonable.',
    category: { id: 'costs-fees', name: 'Costs & Fees', order: 10, description: '', icon: 'dollar-sign' },
  },
];
