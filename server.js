const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));  // Serve frontend files

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('✓ MongoDB Connected');
}).catch(err => {
    console.log('✗ MongoDB Error:', err.message);
});

// ============ SCHEMAS ============

const CaseSchema = new mongoose.Schema({
    caseId: String,
    title: String,
    difficulty: String,
    crimeType: String,
    estimatedPlayTime: String,
    description: String,
    crimeScene: Object,
    victim: Object,
    timeline: Array,
    suspects: Array,
    evidence: Array,
    interrogation_questions: Object,
    solution: Object,
    createdAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
    userId: { type: String, unique: true },
    username: String,
    casesSolved: { type: Number, default: 0 },
    totalScore: { type: Number, default: 0 },
    caseScores: Array,
    solvedCases: Array,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const Case = mongoose.model('Case', CaseSchema);
const User = mongoose.model('User', UserSchema);

// ============ COMPREHENSIVE CASES DATABASE ============

const CASES_DATA = [
    {
        caseId: "case_001",
        title: "The Museum Heist",
        difficulty: "easy",
        crimeType: "Theft & Murder",
        estimatedPlayTime: "20 minutes",
        description: "A priceless Vermeer painting has been stolen from the Metropolitan Museum during a gala. Security chief Marcus Webb was found dead near the main gallery. The killer left no obvious trace.",
        crimeScene: { location: "Metropolitan Museum - Main Gallery", details: "Empty frame, broken glass case, Marcus Webb's body", discoveryTime: "8:47 PM" },
        victim: { name: "Marcus Webb", age: 52, occupation: "Chief of Security", background: "25 years of service, recently divorced, financial troubles" },
        timeline: [
            { time: "7:00 PM", event: "Gala begins, 200 guests present" },
            { time: "7:30 PM", event: "Cameras begin malfunctioning" },
            { time: "8:15 PM", event: "Painting last seen by curator" },
            { time: "8:47 PM", event: "Marcus Webb found dead" },
            { time: "8:50 PM", event: "Police called" }
        ],
        suspects: [
            { id: "s1", name: "Elena Vasquez", age: 38, occupation: "Museum Curator", motive: "Insurance fraud scheme", alibi: "With guests in main hall" },
            { id: "s2", name: "Thomas Blackwell", age: 45, occupation: "Professional Art Thief", motive: "Hired to steal painting", alibi: "Working as parking valet" },
            { id: "s3", name: "Sofia Chen", age: 31, occupation: "IT Manager", motive: "Needed money for medical bills", alibi: "In tech room monitoring systems" },
            { id: "s4", name: "David Mills", age: 52, occupation: "Security Guard", motive: "Corruption and bribery cover-up", alibi: "On patrol in east wing" }
        ],
        evidence: [
            { id: "e1", name: "Camera Shutdown Log", type: "digital", description: "Main security system disabled using Sofia's IT credentials at 7:28 PM. Manual override used." },
            { id: "e2", name: "Poisoned Wine Glass", type: "physical", description: "Cyanide found in Marcus's drink. Trace analysis shows it was added around 8:30 PM. Only his glass poisoned." },
            { id: "e3", name: "Security Keycard", type: "physical", description: "Found near the body. Belongs to David Mills. Shows unusual access to restricted areas at 8:20 PM." },
            { id: "e4", name: "Forged Documentation", type: "document", description: "Insurance claim documents with Elena's signature. Dated 3 days before the theft. Claim amount: $5 million." },
            { id: "e5", name: "Witness Statement", type: "interview", description: "Thomas Blackwell seen arguing with Marcus at 8:00 PM. Overheard discussing 'delivery' and 'payment'." }
        ],
        interrogation_questions: {
            s1: [ { id: "q1", question: "Elena, your signature is on insurance documents dated before the theft. Can you explain?", response: "That's... a precaution. Standard procedure." } ],
            s4: [ { id: "q1", question: "Your keycard was found at the crime scene. How did it get there?", response: "I must have dropped it. I don't know how." } ]
        },
        solution: { culprit_id: "s4", method: "Poisoned wine", motive_explanation: "David was taking bribes from art thieves. Marcus discovered the scheme and threatened to expose him, so David poisoned him to keep his secret.", key_evidence: ["e2", "e3"] }
    },
    {
        caseId: "case_002",
        title: "The Poisoned Dinner",
        difficulty: "easy",
        crimeType: "Murder",
        estimatedPlayTime: "18 minutes",
        description: "Food critic Victoria Ashford collapsed at her own dinner party. She had just published a devastating review of Antoine Blanc's prestigious restaurant, causing it to lose its Michelin stars. Her final meal became her last.",
        crimeScene: { location: "Victoria's Home - Dining Room", details: "Arsenic on dinner plate, partially eaten meal", discoveryTime: "9:30 PM" },
        victim: { name: "Victoria Ashford", age: 58, occupation: "Famous Food Critic", background: "Feared by restaurants, husband died 3 years ago, known for ruthless reviews" },
        timeline: [
            { time: "8:00 PM", event: "Dinner party begins, 8 guests" },
            { time: "8:30 PM", event: "First course served" },
            { time: "8:45 PM", event: "Main course served" },
            { time: "9:15 PM", event: "Victoria complains of bitter taste" },
            { time: "9:30 PM", event: "Victoria collapses, medics called" },
            { time: "9:45 PM", event: "Victoria pronounced dead" }
        ],
        suspects: [
            { id: "s1", name: "Richard Ashford", age: 62, occupation: "Ex-husband", motive: "Inheritance", alibi: "Smoking on the patio outside" },
            { id: "s2", name: "Antoine Blanc", age: 39, occupation: "Acclaimed Chef", motive: "Career revenge", alibi: "In the kitchen preparing courses" },
            { id: "s3", name: "Margaret Chen", age: 45, occupation: "Sous Chef", motive: "Loyalty to Antoine", alibi: "Assisting in kitchen" },
            { id: "s4", name: "Robert Williams", age: 35, occupation: "Waiter/Server", motive: "Paid by Antoine", alibi: "Serving guests" }
        ],
        evidence: [
            { id: "e1", name: "Arsenic Residue", type: "physical", description: "Found only on Victoria's plate. Concentration suggests 2 grams. Not found on other guests' plates." },
            { id: "e2", name: "Kitchen Access Log", type: "document", description: "Shows Antoine left kitchen at 8:42 PM, exactly when main course was being plated. Returned at 8:50 PM." },
            { id: "e3", name: "Arsenic Purchase Record", type: "document", description: "Antoine purchased arsenic 'for pest control' 2 weeks ago. Quantity: 100 grams. Only 30 grams unaccounted for." },
            { id: "e4", name: "Richard's Bank Records", type: "document", description: "Richard received $200,000 insurance payout when Victoria's husband died. Victoria's will leaves everything to Richard." },
            { id: "e5", name: "Threatening Email", type: "digital", description: "Email from Antoine to Victoria: 'Your review destroyed me. I hope you're happy.' Sent day before dinner." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s2", method: "Poisoned dinner plate", motive_explanation: "Victoria's scathing review caused Antoine's restaurant to lose its Michelin stars and customers. The rejection was too much. He decided she had to pay.", key_evidence: ["e1", "e2", "e3", "e5"] }
    },
    {
        caseId: "case_003",
        title: "The Silent Partner",
        difficulty: "medium",
        crimeType: "Embezzlement & Murder",
        estimatedPlayTime: "22 minutes",
        description: "Tech CEO Vincent Park found dead in his office after hours. $2 million missing from company accounts. His partner Sarah claims complete innocence. Investigation reveals a tangled web of secrets.",
        crimeScene: { location: "TechCore Inc. - Executive Office", details: "Blunt force trauma, safe open and empty, blood on desk", discoveryTime: "7:30 AM" },
        victim: { name: "Vincent Park", age: 45, occupation: "CEO of TechCore Inc.", background: "Visionary tech mogul, strict about finances, recently discovered embezzlement" },
        timeline: [
            { time: "6:00 PM", event: "Office building locked for night" },
            { time: "6:30 PM", event: "Access logged: Sarah Chen enters building" },
            { time: "6:45 PM", event: "Access logged: Marcus Johnson enters building" },
            { time: "7:00 PM", event: "Access logged: Vincent Park enters office" },
            { time: "7:30 AM", event: "Cleaner discovers Vincent's body" },
            { time: "7:45 AM", event: "Police called" }
        ],
        suspects: [
            { id: "s1", name: "Sarah Chen", age: 42, occupation: "Business Partner", motive: "Cover-up embezzlement", alibi: "At home alone, no witnesses" },
            { id: "s2", name: "Marcus Johnson", age: 48, occupation: "CFO", motive: "Control of company", alibi: "Left office at 5:30 PM, went to gym" },
            { id: "s3", name: "Lisa Park", age: 32, occupation: "Vincent's Ex-girlfriend", motive: "Revenge for breakup", alibi: "At party with friends" },
            { id: "s4", name: "David Zhang", age: 55, occupation: "Board Member", motive: "Financial dispute", alibi: "At home watching TV" }
        ],
        evidence: [
            { id: "e1", name: "Deleted Financial Logs", type: "digital", description: "Admin access used to transfer $2M to offshore account. Access log shows Sarah's credentials used at 6:32 PM." },
            { id: "e2", name: "Encrypted Files", type: "digital", description: "Files recovered from Vincent's computer show he was investigating fraudulent transactions. Names mentioned: Sarah Chen." },
            { id: "e3", name: "Safe Key Card", type: "physical", description: "Key card from Marcus Johnson's desk found in safe. Safe was opened recently. Fingerprints: Marcus and Vincent." },
            { id: "e4", name: "Murder Weapon", type: "physical", description: "Heavy desk paperweight found near body with blood and hair. Fingerprints: Cannot be identified. Wiped clean." },
            { id: "e5", name: "Text Messages", type: "digital", description: "Messages between Sarah and Marcus: 'Need to stop the investigation.' 'I'll handle it.' Sent day before murder." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s1", method: "Blunt force trauma", motive_explanation: "Vincent discovered Sarah's embezzlement scheme totaling $2 million. He was going to turn her in. Sarah panicked and decided Vincent had to die. She used her access codes to enter the building and killed him.", key_evidence: ["e1", "e2", "e5"] }
    },
    {
        caseId: "case_004",
        title: "The Wedding Tragedy",
        difficulty: "medium",
        crimeType: "Murder",
        estimatedPlayTime: "25 minutes",
        description: "The bride collapsed during her wedding reception. Cyanide was found in her champagne glass. A love triangle, family disputes, and hidden secrets surround this tragic event.",
        crimeScene: { location: "The Grand Ballroom - Reception Hall", details: "Champagne glass with residue, bride on floor, 150 guests present", discoveryTime: "7:15 PM" },
        victim: { name: "Jessica Hamilton", age: 26, occupation: "Wedding Planner / Bride", background: "Just married James, previously engaged to Michael, wealthy family" },
        timeline: [
            { time: "4:00 PM", event: "Ceremony ends" },
            { time: "5:00 PM", event: "Reception begins" },
            { time: "6:30 PM", event: "Champagne toast announced" },
            { time: "6:45 PM", event: "Jessica drinks champagne" },
            { time: "7:00 PM", event: "Jessica collapses" },
            { time: "7:15 PM", event: "Medical team arrives, pronounces dead" }
        ],
        suspects: [
            { id: "s1", name: "James Hamilton", age: 28, occupation: "Groom/Investment Banker", motive: "Marriage was a cover", alibi: "Dancing with groomsmen" },
            { id: "s2", name: "Michael Torres", age: 27, occupation: "Ex-fiancé/Lawyer", motive: "Revenge for abandonment", alibi: "Left party early, upset" },
            { id: "s3", name: "Catherine Hamilton", age: 55, occupation: "Mother of the Bride", motive: "Jessica was disowned due to marriage", alibi: "With father during toast" },
            { id: "s4", name: "Rebecca Torres", age: 24, occupation: "Bridesmaid/Michael's Sister", motive: "Loyalty to brother", alibi: "Helping bride all day" }
        ],
        evidence: [
            { id: "e1", name: "Cyanide Residue", type: "physical", description: "Found in Jessica's champagne glass. Not in other glasses. Concentration: lethal dose." },
            { id: "e2", name: "Cyanide Purchase", type: "document", description: "Chemical purchase records show Michael bought cyanide 'for laboratory work' 3 weeks ago." },
            { id: "e3", name: "Love Letter", type: "document", description: "Letter found in Michael's pocket: 'If I can't have you, nobody can.' Written day before wedding." },
            { id: "e4", name: "Financial Records", type: "document", description: "James took out a $5M life insurance policy on Jessica 2 months before wedding. Recipient: James." },
            { id: "e5", name: "Witness Statement", type: "interview", description: "Bartender saw Michael near the champagne table at 6:35 PM. Said he was 'just passing through'." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s2", method: "Cyanide in champagne", motive_explanation: "Michael was devastated when Jessica left him for James. He couldn't accept the rejection. When he learned they were getting married, his anger turned to rage. He purchased cyanide and poisoned her champagne to take her from James forever.", key_evidence: ["e1", "e2", "e3", "e5"] }
    },
    {
        caseId: "case_005",
        title: "The Corporate Conspiracy",
        difficulty: "hard",
        crimeType: "Murder & Conspiracy",
        estimatedPlayTime: "30 minutes",
        description: "Executive director Harrison Cross found dead in his office. Apparent suicide, but inconsistencies suggest foul play. A multi-million dollar merger deal, insider trading, and cover-ups point to multiple guilty parties.",
        crimeScene: { location: "Morgan Inc. - Top Floor", details: "Found with gun, suicide note, office ransacked, documents missing", discoveryTime: "6:30 AM" },
        victim: { name: "Harrison Cross", age: 58, occupation: "Executive Director of Morgan Inc.", background: "Built company from scratch, recently discovered fraud, planned to expose it" },
        timeline: [
            { time: "5:30 PM", event: "Harrison stayed late at office, alone" },
            { time: "6:00 PM", event: "Access logged: Someone entered floor" },
            { time: "6:15 PM", event: "Multiple people seen near office" },
            { time: "10:00 PM", event: "Night security left area" },
            { time: "6:30 AM", event: "Janitor finds body" },
            { time: "7:00 AM", event: "Police arrive" }
        ],
        suspects: [
            { id: "s1", name: "Victoria Morgan", age: 60, occupation: "Co-founder/Chair", motive: "Protecting company secrets", alibi: "Dinner party with witnesses" },
            { id: "s2", name: "Stephen Cross", age: 32, occupation: "Harrison's Son/VP", motive: "Inheritance dispute", alibi: "At home, wife can confirm" },
            { id: "s3", name: "Amanda Pierce", age: 45, occupation: "CFO", motive: "Insider trading exposure", alibi: "Left office at 5:00 PM" },
            { id: "s4", name: "Derek Santos", age: 50, occupation: "Security Chief", motive: "Blackmail threat", alibi: "Conducting rounds" }
        ],
        evidence: [
            { id: "e1", name: "Suicide Note", type: "document", description: "Typed note: 'I can't face the shame.' Handwriting analysis: 89% probability NOT Harrison's writing." },
            { id: "e2", name: "Gun Residue", type: "physical", description: "GSR found on hands, but pattern inconsistent with self-inflicted wound. Found on Derek Santos's jacket too." },
            { id: "e3", name: "Missing Documents", type: "evidence", description: "Documents proving $50M insider trading scheme. Copies found in Amanda Pierce's home." },
            { id: "e4", name: "Email Evidence", type: "digital", description: "Emails between Victoria and Derek: 'Take care of the Harrison problem.' 'Consider it done.' Sent night before death." },
            { id: "e5", name: "Surveillance Footage", type: "digital", description: "Camera shows Derek entering Harrison's office at 10:30 PM. Door locked from inside. Derek emerged with files at 11:15 PM." },
            { id: "e6", name: "Autopsy Report", type: "document", description: "Traces of sedative found in Harrison's system. Drug administered 1-2 hours before death." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s4", method: "Made murder look like suicide after sedating victim", motive_explanation: "Derek Santos was being blackmailed by Harrison over his involvement in the cover-up. Victoria Morgan ordered the hit to protect the company's secrets. Derek sedated Harrison, made it look like suicide, and stole the evidence documents.", key_evidence: ["e4", "e5", "e6"] }
    },
    {
        caseId: "case_006",
        title: "The Gallery Massacre",
        difficulty: "hard",
        crimeType: "Double Homicide",
        estimatedPlayTime: "32 minutes",
        description: "Two prominent art dealers found dead in the exclusive Riverside Art Gallery after hours. Both shot execution-style. A valuable painting is missing. Clues point to a revenge killing disguised as a robbery gone wrong.",
        crimeScene: { location: "Riverside Art Gallery - Private Collection Room", details: "Two bodies, gunshot wounds, safe open, painting missing", discoveryTime: "8:00 AM" },
        victim: { name: "Robert Sinclair & Patricia Vale", age: "56 & 52", occupation: "Art Dealers/Gallery Owners", background: "Partners for 20 years, known for sharp business practices, made many enemies" },
        timeline: [
            { time: "5:00 PM", event: "Gallery closes to public" },
            { time: "5:30 PM", event: "Robert and Patricia working alone" },
            { time: "6:00 PM", event: "Security system disabled" },
            { time: "6:45 PM", event: "Unknown person enters" },
            { time: "7:00 PM", event: "Two gunshots heard by nearby residents" },
            { time: "8:00 AM", event: "Cleaner finds bodies next day" }
        ],
        suspects: [
            { id: "s1", name: "Marcus Levine", age: 50, occupation: "Disgraced Rival Dealer", motive: "Business rivalry/revenge", alibi: "Claims he was home" },
            { id: "s2", name: "Natasha Sokolov", age: 35, occupation: "Art Forger", motive: "Revenge for being caught/exposed", alibi: "At art show in another city" },
            { id: "s3", name: "David Sinclair", age: 28, occupation: "Robert's Son/Gallery Employee", motive: "Inheritance and power", alibi: "Left at 5:00 PM" },
            { id: "s4", name: "Elena Rossi", age: 40, occupation: "Insurance Agent", motive: "Policy payout", alibi: "Home with family" }
        ],
        evidence: [
            { id: "e1", name: "Ballistics Report", type: "physical", description: "Both victims shot with same .38 caliber weapon. Shots fired at close range, execution style." },
            { id: "e2", name: "Security Override Code", type: "digital", description: "System disabled using master code. Only 5 people have access. Code used at 6:00 PM." },
            { id: "e3", name: "Stolen Painting Records", type: "document", description: "Missing painting valued at $3M. Insurance payout listed as $5M to beneficiary: Elena Rossi." },
            { id: "e4", name: "Cell Tower Data", type: "digital", description: "Natasha's phone pinged tower near gallery at 6:45 PM. Contradicts her claim of being in another city." },
            { id: "e5", name: "Gun Registration", type: "document", description: "David Sinclair registered .38 caliber handgun 2 months ago. Reported stolen 1 month ago but filed no police report." },
            { id: "e6", name: "Forged Artwork", type: "evidence", description: "Evidence that Robert and Patricia were selling Natasha's forgeries as authentic. Payment records show they took 70% commission." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s2", method: "Shot both victims execution-style", motive_explanation: "Natasha discovered Robert and Patricia were profiting enormously from her forgeries while barely paying her. When she demanded fair compensation, they refused and threatened to expose her. Desperate and enraged, Natasha stole David's gun, disabled the security system using the master code she had learned, and killed both of them in a calculated revenge killing designed to look like a robbery.", key_evidence: ["e4", "e6"] }
    },
    {
        caseId: "case_007",
        title: "The Lighthouse Keeper's Secret",
        difficulty: "easy",
        crimeType: "Murder",
        estimatedPlayTime: "20 minutes",
        description: "Lighthouse keeper Samuel Foster found dead at the top of the lighthouse. Apparent fall, but evidence suggests he was pushed. Isolation, secrets, and a hidden relationship point to foul play.",
        crimeScene: { location: "Pelican Point Lighthouse - Top Platform", details: "Body at base of lighthouse, head trauma, signs of struggle", discoveryTime: "6:15 AM" },
        victim: { name: "Samuel Foster", age: 68, occupation: "Lighthouse Keeper", background: "Kept the lighthouse for 40 years, lived alone, had secret meetings" },
        timeline: [
            { time: "9:00 PM", event: "Samuel locked up the lighthouse" },
            { time: "9:30 PM", event: "Sarah Mitchell seen entering lighthouse" },
            { time: "10:00 PM", event: "Footsteps heard on spiral stairs" },
            { time: "10:15 PM", event: "Crash sound heard by nearby residents" },
            { time: "6:15 AM", event: "Delivery person finds body" }
        ],
        suspects: [
            { id: "s1", name: "Sarah Mitchell", age: 45, occupation: "Harbor Master's Assistant", motive: "Affair exposed, blackmail", alibi: "Claims she visited briefly" },
            { id: "s2", name: "Thomas Foster", age: 40, occupation: "Samuel's Estranged Son", motive: "Inheritance and family drama", alibi: "100 miles away at hotel" },
            { id: "s3", name: "Patricia Sauers", age: 55, occupation: "Antique Shop Owner", motive: "Hidden romantic relationship", alibi: "At home reading" },
            { id: "s4", name: "Mark Johnson", age: 35, occupation: "Maintenance Worker", motive: "Dispute over work", alibi: "Night shift at harbor" }
        ],
        evidence: [
            { id: "e1", name: "Love Letters", type: "document", description: "Romantic letters found in Samuel's desk from Sarah Mitchell. Dated within past month." },
            { id: "e2", name: "Security Camera", type: "digital", description: "Footage shows Sarah entering at 9:30 PM, leaving at 10:20 PM looking disheveled." },
            { id: "e3", name: "Bruise Pattern", type: "physical", description: "Bruises on Samuel's back consistent with being pushed, not a fall." },
            { id: "e4", name: "Blackmail Notes", type: "document", description: "Notes found in Samuel's drawer: 'Pay me or I tell your son about us.'" },
            { id: "e5", name: "Hotel Receipt", type: "document", description: "Thomas Foster's hotel bill shows he checked in at 6:00 PM, checked out at 7:00 AM." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s1", method: "Pushed from lighthouse platform", motive_explanation: "Sarah was having an affair with Samuel. When he threatened to end it and refused to pay her blackmail, she confronted him at the lighthouse. During their argument, she pushed him down the stairs. The impact killed him.", key_evidence: ["e1", "e2", "e3"] }
    },
    {
        caseId: "case_008",
        title: "The Bookstore Murder",
        difficulty: "easy",
        crimeType: "Murder",
        estimatedPlayTime: "18 minutes",
        description: "Rare book collector Howard Pierce was found dead in his locked bookstore after closing. Stabbed multiple times. A valuable first edition was missing. Collectors, rivals, and employees all had motive.",
        crimeScene: { location: "Pierce's Rare Books - Back Storage", details: "Body with stab wounds, blood trail, locked room", discoveryTime: "8:30 AM" },
        victim: { name: "Howard Pierce", age: 62, occupation: "Rare Book Dealer", background: "Wealthy, competitive, had disputes with fellow collectors" },
        timeline: [
            { time: "6:00 PM", event: "Bookstore closes" },
            { time: "6:30 PM", event: "Howard alone in storage room" },
            { time: "7:00 PM", event: "Alarm system disabled" },
            { time: "7:15 PM", event: "Scream heard by neighbor" },
            { time: "8:30 AM", event: "Manager finds body" }
        ],
        suspects: [
            { id: "s1", name: "Jennifer Pierce", age: 35, occupation: "Howard's Daughter", motive: "Inheritance and family conflict", alibi: "Shopping at mall, has receipts" },
            { id: "s2", name: "Marcus Webb", age: 55, occupation: "Rival Book Collector", motive: "Competitive dispute over rare books", alibi: "Alone at home" },
            { id: "s3", name: "Lisa Chen", age: 28, occupation: "Bookstore Employee", motive: "Low wages and mistreatment", alibi: "At movies with friend" },
            { id: "s4", name: "Victor Rothstein", age: 70, occupation: "Rare Books Appraiser", motive: "Business disagreement", alibi: "At charity dinner" }
        ],
        evidence: [
            { id: "e1", name: "Murder Weapon", type: "physical", description: "Rare vintage letter opener found at scene. Belonged to Howard's collection. Fingerprints: Jennifer Pierce" },
            { id: "e2", name: "Missing Book", type: "evidence", description: "Missing 1st edition worth $50,000. Partial inventory shows Howard refused to sell to Marcus Webb." },
            { id: "e3", name: "Security Override", type: "digital", description: "Alarm disabled using employee code. Lisa Chen's code was used at 7:00 PM." },
            { id: "e4", name: "Email Chain", type: "digital", description: "Emails between Jennifer and Howard: 'You'll regret how you treat me.' Sent week before murder." },
            { id: "e5", name: "Bank Records", type: "document", description: "Jennifer desperately needs money. Medical bills totaling $200,000. Howard refused to help." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s1", method: "Stabbed with letter opener", motive_explanation: "Jennifer needed $200,000 for medical treatment but Howard refused to help. She broke into the bookstore using Lisa's employee code, confronted her father, and in a rage stabbed him with his own rare letter opener.", key_evidence: ["e1", "e4", "e5"] }
    },
    {
        caseId: "case_009",
        title: "The Ski Lodge Mystery",
        difficulty: "medium",
        crimeType: "Murder",
        estimatedPlayTime: "25 minutes",
        description: "During a winter retreat at an exclusive ski lodge, resort manager Derek Lane was found dead in his locked office. Snowstorm trapped guests and staff. A dangerous secret threatens to expose multiple people.",
        crimeScene: { location: "Whitecrest Ski Lodge - Manager's Office", details: "Found at desk, poisoned coffee, locked door", discoveryTime: "8:00 AM" },
        victim: { name: "Derek Lane", age: 50, occupation: "Ski Lodge Manager", background: "Knew everyone's secrets, had blackmail files" },
        timeline: [
            { time: "6:00 PM", event: "Guests arrive at lodge, snowstorm begins" },
            { time: "7:00 PM", event: "Dinner service" },
            { time: "8:30 PM", event: "Derek seen going to office" },
            { time: "9:00 PM", event: "Last seen alive" },
            { time: "8:00 AM", event: "Found dead, coffee poisoned" }
        ],
        suspects: [
            { id: "s1", name: "Robert Hayes", age: 45, occupation: "Guest/CEO", motive: "Blackmail about embezzlement", alibi: "In room with wife" },
            { id: "s2", name: "Catherine Lawson", age: 38, occupation: "Guest/Doctor", motive: "Medical license threatened", alibi: "At spa with friends" },
            { id: "s3", name: "Marcus Stone", age: 42, occupation: "Chef", motive: "Derek was affair with Marcus's wife", alibi: "Cooking dinner" },
            { id: "s4", name: "Laura Stone", age: 40, occupation: "Spa Manager", motive: "Derek wanted to end affair", alibi: "At spa desk" }
        ],
        evidence: [
            { id: "e1", name: "Blackmail Files", type: "document", description: "Files found showing Derek had compromising information on 3 of the suspects." },
            { id: "e2", name: "Poison Analysis", type: "physical", description: "Cyanide found in coffee. Poison available in lodge kitchen." },
            { id: "e3", name: "Text Messages", type: "digital", description: "Laura to Derek: 'You'll regret what you're doing.' Sent 2 hours before death." },
            { id: "e4", name: "Affair Evidence", type: "document", description: "Love letters between Derek and Laura found in office drawer." },
            { id: "e5", name: "Key Card Access", type: "digital", description: "Laura's key card used to access office at 8:45 PM." },
            { id: "e6", name: "Employee Motive", type: "document", description: "Derek planned to fire Marcus and reveal his wife's affair." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s4", method: "Poisoned coffee with cyanide", motive_explanation: "Laura and Derek were having an affair, but Derek wanted to end it and keep Laura's reputation. When she found out he was going to fire her husband and expose them, she poisoned his coffee during her evening rounds.", key_evidence: ["e3", "e4", "e5"] }
    },
    {
        caseId: "case_010",
        title: "The Charity Gala Poisoning",
        difficulty: "medium",
        crimeType: "Murder",
        estimatedPlayTime: "23 minutes",
        description: "During an exclusive charity gala fundraiser, philanthropist Eleanor Whitmore collapsed. Poison in her champagne. A scandal involving donations, fraud, and hidden identities threatens wealthy elites.",
        crimeScene: { location: "Grand Hotel Ballroom - Charity Gala", details: "Victim at table, champagne glass, 500 guests present", discoveryTime: "9:45 PM" },
        victim: { name: "Eleanor Whitmore", age: 72, occupation: "Philanthropist/Charity Founder", background: "Wealthy widow, recently discovered fraud in charity foundation" },
        timeline: [
            { time: "7:00 PM", event: "Gala begins" },
            { time: "8:00 PM", event: "Champagne service begins" },
            { time: "8:30 PM", event: "Eleanor drinks from her glass" },
            { time: "9:15 PM", event: "Eleanor feels ill" },
            { time: "9:45 PM", event: "Eleanor collapses, pronounced dead shortly" }
        ],
        suspects: [
            { id: "s1", name: "Victoria Whitmore", age: 45, occupation: "Eleanor's Daughter-in-law", motive: "Inheritance dispute", alibi: "Giving toast on stage" },
            { id: "s2", name: "Charles Pemberton", age: 55, occupation: "Charity Director", motive: "Fraud cover-up", alibi: "At silent auction" },
            { id: "s3", name: "Jennifer Walsh", age: 50, occupation: "Event Planner", motive: "Blackmail threat", alibi: "Managing event" },
            { id: "s4", name: "David Chen", age: 38, occupation: "Waiter", motive: "Paid assassin", alibi: "Serving tables" }
        ],
        evidence: [
            { id: "e1", name: "Poison Trace", type: "physical", description: "Ricin found only in Eleanor's glass. Not detected in other glasses." },
            { id: "e2", name: "Financial Records", type: "document", description: "Charles embezzled $2 million from foundation. Eleanor discovered it week before gala." },
            { id: "e3", name: "Will Documents", type: "document", description: "Eleanor changed her will 3 days before gala. Removed Charles as beneficiary." },
            { id: "e4", name: "Cell Records", type: "digital", description: "David received large payment from untraceable account day before event." },
            { id: "e5", name: "Video Footage", type: "digital", description: "Camera shows David near Eleanor's table at 8:25 PM, suspicious movement." },
            { id: "e6", name: "Blackmail Note", type: "document", description: "Note in Jennifer's purse: 'Deliver the poison or your addiction goes public.'" }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s4", method: "Ricin poisoning", motive_explanation: "David was hired as a hired killer by Charles Pemberton who feared Eleanor would expose his fraud. David was paid $50,000 and threatened with blackmail. He poisoned Eleanor's champagne during service, making it appear to be a random assassination.", key_evidence: ["e4", "e5"] }
    },
    {
        caseId: "case_011",
        title: "The Campus Murder",
        difficulty: "medium",
        crimeType: "Murder",
        estimatedPlayTime: "24 minutes",
        description: "Professor William Hart found dead in his university office. A jealous colleague, a spurned student, and academic rivalries create multiple suspects. His latest research could revolutionize medicine.",
        crimeScene: { location: "University - Medical Research Building, Office 317", details: "Found at desk, head trauma, safe forced open", discoveryTime: "7:30 AM" },
        victim: { name: "William Hart", age: 58, occupation: "Medical Research Professor", background: "Brilliant but arrogant, had recent breakthrough in cancer research" },
        timeline: [
            { time: "4:00 PM", event: "William in office working on research" },
            { time: "5:30 PM", event: "Campus gets quiet, most students leave" },
            { time: "6:00 PM", event: "William seen alone in building" },
            { time: "6:45 PM", event: "Night security makes rounds" },
            { time: "7:30 AM", event: "Cleaner discovers body" }
        ],
        suspects: [
            { id: "s1", name: "Rebecca Stone", age: 35, occupation: "Professor/Colleague", motive: "Plagiarism of her research", alibi: "Working late in lab" },
            { id: "s2", name: "Michael Torres", age: 22, occupation: "Graduate Student", motive: "Failed grade, academic dismissal", alibi: "Study group at library" },
            { id: "s3", name: "Dr. James Elliott", age: 62, occupation: "Department Chair", motive: "Budget cuts affecting his funding", alibi: "At faculty dinner" },
            { id: "s4", name: "Amanda Foster", age: 24, occupation: "Undergraduate Student", motive: "Unwanted attention, harassment", alibi: "Dorm room with roommate" }
        ],
        evidence: [
            { id: "e1", name: "Research Notes", type: "document", description: "Rebecca's handwriting matches similar research notes found in William's office. Shows pattern of idea theft." },
            { id: "e2", name: "Email Threats", type: "digital", description: "Emails from Michael to William: 'You'll pay for failing me.' 'I'll make you sorry.'" },
            { id: "e3", name: "Murder Weapon", type: "physical", description: "Heavy award trophy, William's own 'Excellence in Research' award. Fingerprints: Rebecca Stone" },
            { id: "e4", name: "Grade Book", type: "document", description: "Michael's grade just changed from F to passing day before murder. William's password used." },
            { id: "e5", name: "Safe Contents", type: "evidence", description: "Safe was forced open. Missing: Research papers and patent documents worth millions." },
            { id: "e6", name: "Harassment Report", type: "document", description: "Amanda filed complaint about William's inappropriate comments. He was under investigation." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s1", method: "Blunt force with trophy", motive_explanation: "Rebecca discovered that William had stolen years of her research and was publishing it under his name. The latest breakthrough was entirely hers. She confronted him, and in the heat of the argument, she grabbed his trophy and struck him fatally. She then forced his safe to steal back her original research.", key_evidence: ["e1", "e3", "e5"] }
    },
    {
        caseId: "case_012",
        title: "The Restaurant Owner's Fall",
        difficulty: "medium",
        crimeType: "Murder",
        estimatedPlayTime: "26 minutes",
        description: "Celebrity chef Marco Giovanni found dead in the wine cellar of his Michelin-starred restaurant. Multiple bottles of expensive wine scattered. A failed merger, financial troubles, and passionate enemies abound.",
        crimeScene: { location: "Ristorante Giovanni - Wine Cellar", details: "Found at bottom of wine cellar stairs, expensive wine bottles broken, head wound", discoveryTime: "9:00 AM" },
        victim: { name: "Marco Giovanni", age: 48, occupation: "Celebrity Chef/Restaurant Owner", background: "Recently faced financial difficulties, merger deal fell through" },
        timeline: [
            { time: "10:00 PM", event: "Restaurant closes" },
            { time: "10:30 PM", event: "Staff leaves, Marco alone" },
            { time: "11:00 PM", event: "Marco goes to wine cellar" },
            { time: "11:30 PM", event: "Sound of crash heard" },
            { time: "9:00 AM", event: "Sous chef finds body" }
        ],
        suspects: [
            { id: "s1", name: "Antonio Rossi", age: 45, occupation: "Business Partner/Investor", motive: "Merger deal breakdown costs him millions", alibi: "At home alone" },
            { id: "s2", name: "Lucia Giovanni", age: 46, occupation: "Marco's Wife", motive: "Affair and divorce", alibi: "At spa with friends" },
            { id: "s3", name: "Gabriel Trent", age: 38, occupation: "Critic/Food Writer", motive: "Revenge for poor review Marco gave his restaurant", alibi: "Writing at home" },
            { id: "s4", name: "Sophia Deluca", age: 32, occupation: "Sous Chef/Lover", motive: "Marco threatened to fire her for affair", alibi: "Left at 10:15 PM" }
        ],
        evidence: [
            { id: "e1", name: "Wine Bottle", type: "physical", description: "Expensive bottle used as weapon. Fingerprints: Antonio Rossi" },
            { id: "e2", name: "Financial Documents", type: "document", description: "Antonio's merger investment would have made him millions. Documents showing Marco was backing out." },
            { id: "e3", name: "Love Letters", type: "document", description: "Letters from Marco to Sophia found in office. Recent one stating: 'I can't continue this.'" },
            { id: "e4", name: "Email Threats", type: "digital", description: "Gabriel's emails to Marco: 'Your negative review ruined me. You'll pay.' Sent week before." },
            { id: "e5", name: "Divorce Papers", type: "document", description: "Lucia filed for divorce. Settlement would cost Marco half of restaurant." },
            { id: "e6", name: "Key Card Access", type: "digital", description: "Antonio's key card shows access to restaurant at 11:00 PM, then 5:00 AM." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s1", method: "Pushed down stairs with wine bottle injury", motive_explanation: "Antonio's merger deal would have netted him $15 million, but Marco was backing out at the last minute. When Marco refused to proceed, Antonio confronted him in the wine cellar. They argued, Antonio pushed Marco down the stairs, then smashed him with an expensive bottle to cover up the fall.", key_evidence: ["e1", "e2", "e6"] }
    },
    {
        caseId: "case_013",
        title: "The Inheritance Scheme",
        difficulty: "hard",
        crimeType: "Murder & Fraud",
        estimatedPlayTime: "28 minutes",
        description: "Elderly millionaire Richard Ashton found dead in his mansion. Heart attack apparent, but circumstances suggest poisoning. A will worth $50 million, greedy relatives, and a mysterious caretaker create a tangled web.",
        crimeScene: { location: "Ashton Mansion - Master Bedroom", details: "Found in bed, no signs of struggle, empty medication bottles", discoveryTime: "8:00 AM" },
        victim: { name: "Richard Ashton", age: 84, occupation: "Retired Industrialist", background: "Extremely wealthy, recently rewrote will, had heart condition" },
        timeline: [
            { time: "8:00 PM", event: "Richard takes evening medication" },
            { time: "9:00 PM", event: "Caretaker brings water and medication" },
            { time: "10:00 PM", event: "Richard retires to bedroom" },
            { time: "12:00 AM", event: "Caretaker makes final rounds" },
            { time: "8:00 AM", event: "Caretaker finds Richard dead" }
        ],
        suspects: [
            { id: "s1", name: "Margaret Ashton", age: 55, occupation: "Richard's Daughter", motive: "Inheritance reduced due to new will", alibi: "At home, lives across town" },
            { id: "s2", name: "Dr. Thomas Blake", age: 60, occupation: "Personal Physician", motive: "Generous payments from relatives", alibi: "On call at hospital" },
            { id: "s3", name: "Elena Rodriguez", age: 42, occupation: "Live-in Caretaker", motive: "Named in new will for $5 million", alibi: "In servants quarters" },
            { id: "s4", name: "Steven Ashton", age: 28, occupation: "Richard's Grandson", motive: "Gambling debts, needs money", alibi: "Casino, has witnesses" }
        ],
        evidence: [
            { id: "e1", name: "Medication Tampering", type: "physical", description: "Richard's heart medication mixed with digitalis (cardiac poison). Lethal dose." },
            { id: "e2", name: "Old Will", type: "document", description: "Original will splits $50M equally among Margaret and Steven. Margaret gets $25M." },
            { id: "e3", name: "New Will", type: "document", description: "Recent will leaves $40M to Elena Rodriguez, only $10M to Margaret, nothing to Steven." },
            { id: "e4", name: "Hand-writing Analysis", type: "document", description: "Signature on new will suspicious. Likely forged by Elena." },
            { id: "e5", name: "Financial Records", type: "document", description: "Elena's family in debt. She has motive. Also found receiving payments from Dr. Blake." },
            { id: "e6", name: "Fingerprints", type: "physical", description: "Elena's fingerprints on medication bottle tampering location." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s3", method: "Poisoned medication", motive_explanation: "Elena discovered she wasn't in Richard's original will. Working with Dr. Blake, she convinced Richard to change his will naming her as primary beneficiary ($40M). When Richard showed signs of reconsidering, Elena poisoned his medication with digitalis, making it look like a heart attack. Dr. Blake falsified the medical report.", key_evidence: ["e1", "e5", "e6"] }
    },
    {
        caseId: "case_014",
        title: "The Theater Tragedy",
        difficulty: "hard",
        crimeType: "Murder",
        estimatedPlayTime: "30 minutes",
        description: "During opening night of a controversial play, theater director Samuel Price was found dead in his locked office. The show was about to be shut down due to scandals. Actors, producers, and rivals all wanted him silenced.",
        crimeScene: { location: "Majestic Theater - Director's Office", details: "Found at desk, poisoned drink, locked door, script nearby", discoveryTime: "10:30 PM" },
        victim: { name: "Samuel Price", age: 52, occupation: "Theater Director", background: "Ambitious, had inappropriate relationships with actors, faced accusations" },
        timeline: [
            { time: "6:00 PM", event: "Final rehearsal before opening night" },
            { time: "7:00 PM", event: "Samuel alone in office" },
            { time: "7:30 PM", event: "Assistant brings coffee" },
            { time: "8:00 PM", event: "Show begins" },
            { time: "10:00 PM", event: "Show ends, Samuel not at curtain call" },
            { time: "10:30 PM", event: "Found dead" }
        ],
        suspects: [
            { id: "s1", name: "Victoria Hayes", age: 38, occupation: "Lead Actress", motive: "Harassment and career sabotage", alibi: "Performing on stage all evening" },
            { id: "s2", name: "Charles Whitmore", age: 65, occupation: "Producer", motive: "Show would bankrupt investors", alibi: "In production booth" },
            { id: "s3", name: "James Wilson", age: 45, occupation: "Stage Manager", motive: "Affair with Samuel's wife", alibi: "Managing stage all evening" },
            { id: "s4", name: "Natalie Price", age: 48, occupation: "Samuel's Wife", motive: "Infidelity and emotional abuse", alibi: "At home, with daughter" }
        ],
        evidence: [
            { id: "e1", name: "Poisoned Coffee", type: "physical", description: "Strychnine found in Samuel's coffee cup. Came from theater prop room." },
            { id: "e2", name: "Harassment Complaints", type: "document", description: "Victoria filed multiple complaints about Samuel's inappropriate behavior. Complaints were dismissed." },
            { id: "e3", name: "Financial Documents", type: "document", description: "Charles invested $5M in the play. Show would lose money. Insurance payout if Samuel dies." },
            { id: "e4", name: "Text Messages", type: "digital", description: "James and Natalie's messages: 'He has to pay for what he's done.' 'Leave this to me.'" },
            { id: "e5", name: "Affair Evidence", type: "document", description: "Love letters between James and Natalie. Samuel recently discovered them." },
            { id: "e6", name: "Access Log", type: "digital", description: "Only Natalie and James had access codes to office that evening." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s4", method: "Strychnine poisoning", motive_explanation: "Natalie discovered Samuel's infidelities and cruel treatment. She was divorcing him but he threatened to leave her nothing. James, who was in love with her, helped her gain access to poison from the prop room. Natalie put strychnine in Samuel's coffee, making it look like a random office poisoning during the chaos of opening night.", key_evidence: ["e4", "e5", "e6"] }
    },
    {
        caseId: "case_015",
        title: "The Pharmaceutical Conspiracy",
        difficulty: "hard",
        crimeType: "Murder & Corporate Crime",
        estimatedPlayTime: "32 minutes",
        description: "Pharmaceutical executive Dr. Rachel Chen found dead in her home. She was about to expose that a company's drug caused serious side effects. Corporate conspiracy, suppressed research, and billions at stake create multiple powerful suspects.",
        crimeScene: { location: "Dr. Chen's Home - Study", details: "Found at desk, apparent overdose, research papers scattered, computer searched", discoveryTime: "6:00 PM" },
        victim: { name: "Dr. Rachel Chen", age: 52, occupation: "Pharmaceutical Executive/Researcher", background: "Brilliant scientist, recently discovered dangerous side effects of company's flagship drug" },
        timeline: [
            { time: "4:00 PM", event: "Rachel working from home on research" },
            { time: "5:00 PM", event: "Visitor arrives - unclear who" },
            { time: "5:30 PM", event: "Visitor leaves" },
            { time: "6:00 PM", event: "Found dead by family member" }
        ],
        suspects: [
            { id: "s1", name: "Gerald Lawson", age: 58, occupation: "Company CEO", motive: "Drug worth $2B in sales, recall would destroy company", alibi: "At board meeting" },
            { id: "s2", name: "Dr. Michael Hayes", age: 55, occupation: "Chief Medical Officer", motive: "Company loyalty and stock options worth millions", alibi: "At clinic seeing patients" },
            { id: "s3", name: "Karen Mitchell", age: 45, occupation: "Corporate Counsel", motive: "Lawsuits would cost company billions", alibi: "Working from office" },
            { id: "s4", name: "David Chen", age: 54, occupation: "Rachel's Husband/Psychiatrist", motive: "Life insurance, affair with younger woman", alibi: "At hospital, on call" }
        ],
        evidence: [
            { id: "e1", name: "Overdose Analysis", type: "physical", description: "Insulin overdose. Rachel was not diabetic. Only David had access to insulin." },
            { id: "e2", name: "Research Papers", type: "document", description: "Rachel's findings showing drug causes severe liver damage in 3% of users. 50,000 people affected." },
            { id: "e3", name: "Email Chain", type: "digital", description: "Emails between Gerald and Michael: 'Rachel's research must be contained.' 'Consider it handled.'" },
            { id: "e4", name: "Insurance Policy", type: "document", description: "David recently tripled Rachel's life insurance to $10M. Beneficiary: David." },
            { id: "e5", name: "Affair Evidence", type: "document", description: "David in relationship with 28-year-old yoga instructor. Seeking divorce." },
            { id: "e6", name: "Access Records", type: "digital", description: "David's car near Rachel's home at 5:15 PM. Building access logs show him entering." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s4", method: "Insulin overdose", motive_explanation: "David learned that Rachel's research would expose the drug's dangers and the resulting lawsuits would bankrupt them. He stood to gain $10M from her insurance and wanted to be with his younger girlfriend. He injected Rachel with a lethal insulin dose, making it look like an overdose. The company executives knew nothing of his involvement but had their own motives.", key_evidence: ["e1", "e4", "e5", "e6"] }
    },
    {
        caseId: "case_016",
        title: "The Gallery Owner's Demise",
        difficulty: "hard",
        crimeType: "Murder",
        estimatedPlayTime: "31 minutes",
        description: "Contemporary art gallery owner Sophia Marino found dead in her closed gallery. Strangled, valuable paintings missing. Art world rivalries, forgery scandal, and a secret identity create a complex murder.",
        crimeScene: { location: "Marino Contemporary Gallery - Back Room", details: "Found strangled, paintings missing, ransacked office, safe forced open", discoveryTime: "10:00 AM" },
        victim: { name: "Sophia Marino", age: 50, occupation: "Gallery Owner/Art Dealer", background: "High-end contemporary art dealer, recent scandal over authenticity of pieces" },
        timeline: [
            { time: "5:00 PM", event: "Gallery closes" },
            { time: "5:30 PM", event: "Sophia alone in gallery doing inventory" },
            { time: "6:00 PM", event: "Visitor arrives" },
            { time: "6:45 PM", event: "Loud argument heard by neighbor" },
            { time: "7:00 PM", event: "Visitor leaves hurriedly" },
            { time: "10:00 AM", event: "Cleaner finds body" }
        ],
        suspects: [
            { id: "s1", name: "Vincent Rossi", age: 48, occupation: "Art Forger", motive: "Sophia was exposing his forgeries worth millions", alibi: "Claims he was at home" },
            { id: "s2", name: "Lucia Marino", age: 32, occupation: "Sophia's Daughter/Assistant", motive: "Inheritance and escape abusive mother", alibi: "Left at 5:00 PM to meet friend" },
            { id: "s3", name: "Thomas Bentley", age: 55, occupation: "Competing Gallery Owner", motive: "Sophia's gallery was stealing his clients", alibi: "At charity event with many witnesses" },
            { id: "s4", name: "Marco Deluca", age: 45, occupation: "Art Investor/Collector", motive: "Paintings in gallery were revealed as forgeries, lost $5M", alibi: "At home, alone" }
        ],
        evidence: [
            { id: "e1", name: "Strangulation Evidence", type: "physical", description: "Marks indicate strangling with art canvas material. Fibers match those at forger's studio." },
            { id: "e2", name: "Forgery Documents", type: "document", description: "Documents in Sophia's safe proving Vincent created high-value forgeries. Painting values: $20M." },
            { id: "e3", name: "Insurance Fraud", type: "document", description: "Sophia in financial trouble. Gallery losing customers due to forgery scandal. Insurance policy $10M." },
            { id: "e4", name: "Custody Battle", type: "document", description: "Lucia fighting her mother over family trust. Sophia was cutting her off financially." },
            { id: "e5", name: "Email Chain", type: "digital", description: "Vincent to Sophia: 'You'll regret exposing me.' 'I'm ruined because of you.'" },
            { id: "e6", name: "Witness Statement", type: "interview", description: "Neighbor heard man's voice arguing with Sophia. Heard name 'Vincent' clearly." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s1", method: "Strangulation with canvas material", motive_explanation: "Vincent's career was destroyed when Sophia planned to expose his forgery network to the authorities and insurance companies. His forged paintings worth $20M were in galleries worldwide. When Sophia refused to keep silent, Vincent came to her gallery in the evening and strangled her with canvas material. He forced the safe to steal back the proof of his forgery scheme.", key_evidence: ["e1", "e2", "e5", "e6"] }
    },
    {
        caseId: "case_017",
        title: "The Lawyer's Secret",
        difficulty: "hard",
        crimeType: "Murder",
        estimatedPlayTime: "29 minutes",
        description: "Defense attorney Jonathan Blake found dead in his office building after hours. Known for defending the guilty through questionable means, he had accumulated powerful enemies. Corruption, blackmail, and justice collide.",
        crimeScene: { location: "Blake & Associates Law Firm - Penthouse Office", details: "Found at desk, single gunshot wound, safe open, documents missing", discoveryTime: "8:00 AM" },
        victim: { name: "Jonathan Blake", age: 60, occupation: "Defense Attorney", background: "Brilliant but unethical, defended criminals using bribery and corruption, had blackmail files" },
        timeline: [
            { time: "6:00 PM", event: "Office staff leaves" },
            { time: "7:00 PM", event: "Jonathan alone in office" },
            { time: "7:30 PM", event: "Security sees visitor enter building" },
            { time: "8:00 PM", event: "Gunshot heard on penthouse floor" },
            { time: "8:00 AM", event: "Cleaning staff finds body" }
        ],
        suspects: [
            { id: "s1", name: "Sarah Mitchell", age: 38, occupation: "Prosecutor", motive: "Jonathan got murderer acquitted; victim was her sister", alibi: "At home with family" },
            { id: "s2", name: "Judge Robert Harris", age: 65, occupation: "Federal Judge", motive: "Blackmail by Jonathan about accepting bribes", alibi: "At home, with wife" },
            { id: "s3", name: "Marcus Stone", age: 42, occupation: "Detective/Former Client", motive: "Revenge for being betrayed in court", alibi: "Working night shift" },
            { id: "s4", name: "Elizabeth Blake", age: 56, occupation: "Jonathan's Wife", motive: "Infidelity, divorce, jealousy", alibi: "Dinner with friends, can confirm" }
        ],
        evidence: [
            { id: "e1", name: "Blackmail Files", type: "document", description: "Jonathan's hidden safe contained blackmail on Judge Harris: bribes totaling $500K." },
            { id: "e2", name: "Judge's Letters", type: "document", description: "Judge's private letters to Jonathan threatening: 'If you expose me, you'll pay.'" },
            { id: "e3", name: "Gun Records", type: "document", description: "Gun used in murder registered to Jonathan. Registered 6 months ago." },
            { id: "e4", name: "Victim Connection", type: "document", description: "Jonathan's most famous case: got murderer acquitted. Victim was Sarah's sister." },
            { id: "e5", name: "Motive Documentation", type: "document", description: "Jonathan recently fired Marcus as client after being arrested again. Marcus blamed Jonathan." },
            { id: "e6", name: "Building Security", type: "digital", description: "Security footage shows Judge Harris entering building at 7:25 PM using his judge privileges." }
        ],
        interrogation_questions: {},
        solution: { culprit_id: "s2", method: "Gunshot with Jonathan's own gun", motive_explanation: "Judge Harris had been paying Jonathan millions in bribes over the years. When Jonathan threatened to expose the blackmail files to the FBI, Harris saw his career and freedom ending. He used his position to access the building after hours, found Jonathan in his office, shot him with Jonathan's own gun, and retrieved the blackmail files from the safe.", key_evidence: ["e1", "e2", "e6"] }
    }
];

// ============ ROUTES ============

// Get all cases
app.get('/api/cases', async (req, res) => {
    try {
        let cases = await Case.find();
        if (cases.length === 0) {
            await Case.insertMany(CASES_DATA);
            cases = await Case.find();
        }
        res.json(cases);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get single case
app.get('/api/cases/:caseId', async (req, res) => {
    try {
        const caseData = await Case.findOne({ caseId: req.params.caseId });
        if (!caseData) return res.status(404).json({ error: 'Case not found' });
        res.json(caseData);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create or update user
app.post('/api/users', async (req, res) => {
    try {
        const { userId, username, casesSolved, totalScore, caseScores } = req.body;
        
        let user = await User.findOne({ userId });
        if (user) {
            user.username = username;
            user.casesSolved = casesSolved;
            user.totalScore = totalScore;
            user.caseScores = caseScores;
            user.updatedAt = new Date();
        } else {
            user = new User({
                userId,
                username,
                casesSolved,
                totalScore,
                caseScores,
                solvedCases: []
            });
        }
        await user.save();
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get user
app.get('/api/users/:userId', async (req, res) => {
    try {
        const user = await User.findOne({ userId: req.params.userId });
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get leaderboard
app.get('/api/leaderboard', async (req, res) => {
    try {
        const leaderboard = await User.find()
            .sort({ totalScore: -1 })
            .limit(50);
        res.json(leaderboard);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Save game progress
app.post('/api/save-progress', async (req, res) => {
    try {
        const { userId, caseId, score, solved } = req.body;
        
        let user = await User.findOne({ userId });
        if (!user) return res.status(404).json({ error: 'User not found' });
        
        user.caseScores.push({ case: caseId, score });
        user.totalScore += score;
        if (solved) {
            user.casesSolved++;
            user.solvedCases.push(caseId);
        }
        user.updatedAt = new Date();
        await user.save();
        
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'running',
        timestamp: new Date().toISOString(),
        mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    });
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🔍 Detective Game API running on http://localhost:${PORT}`);
    console.log(`📊 Leaderboard: http://localhost:${PORT}/api/leaderboard`);
    console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
});
