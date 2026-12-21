export const CATEGORIES = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"] as const;

/** What an operator can choose in the Add a Batch form. Keep in step with batch.model.ts on the server. */
export const CROP_TYPES = ["Rice", "Wheat", "Fruit", "Vegetable", "Spice", "Meat", "Grain", "Other"] as const;
/** Every category a batch can have, for the filter. */
export const BATCH_CATEGORIES = [...new Set<string>([...CATEGORIES, ...CROP_TYPES])];

/** The 64 districts of Bangladesh. Keep in step with soshyo-server/src/constants/districts.ts. */
export const DISTRICTS = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogura", "Brahmanbaria", "Chandpur",
  "Chapainawabganj", "Chattogram", "Chuadanga", "Cox's Bazar", "Cumilla", "Dhaka", "Dinajpur",
  "Faridpur", "Feni", "Gaibandha", "Gazipur", "Gopalganj", "Habiganj", "Jamalpur", "Jashore",
  "Jhalokathi", "Jhenaidah", "Joypurhat", "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram",
  "Kushtia", "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura", "Manikganj", "Meherpur",
  "Moulvibazar", "Munshiganj", "Mymensingh", "Naogaon", "Narail", "Narayanganj", "Narsingdi",
  "Natore", "Netrokona", "Nilphamari", "Noakhali", "Pabna", "Panchagarh", "Patuakhali", "Pirojpur",
  "Rajbari", "Rajshahi", "Rangamati", "Rangpur", "Satkhira", "Shariatpur", "Sherpur", "Sirajganj",
  "Sunamganj", "Sylhet", "Tangail", "Thakurgaon",
] as const;

export const PHONE_PATTERN = /^(\+?88)?01[3-9]\d{8}$/;

// The server checks the same rules.
export const PASSWORD_HINT = "At least 6 characters, with an uppercase and a lowercase letter";
export const PASSWORD_RULES = {
  required: "Choose a password",
  validate: {
    length: (v: string) => v.length >= 6 || "Use at least 6 characters",
    upper: (v: string) => /[A-Z]/.test(v) || "Add an uppercase letter",
    lower: (v: string) => /[a-z]/.test(v) || "Add a lowercase letter",
  },
};
