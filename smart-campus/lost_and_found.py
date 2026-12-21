import json
import os
import re
from datetime import datetime
from typing import Any

DATA_FILE = "lost_and_found_data.json"

CATEGORIES = {
    "1": "Electronics",
    "2": "Books",
    "3": "Accessories",
    "4": "Personal Belongings",
    "5": "Others",
}

SRN_PATTERN = re.compile(r"^PES\d{7,10}$", re.IGNORECASE)
DATE_PATTERN = re.compile(r"^\d{2}-\d{2}-\d{4}$")
STOPWORDS = {"with", "and", "the", "for", "of", "in", "a", "an", "item", "logo"}


def load_records(filepath: str = DATA_FILE) -> dict[str, list[dict[str, Any]]]:
    """Load lost and found records from JSON with fallback and error handling."""
    default_data = {"lost": [], "found": []}
    if not os.path.exists(filepath):
        return default_data

    try:
        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)
        if not isinstance(data, dict):
            raise ValueError("JSON root must be an object.")
        data.setdefault("lost", [])
        data.setdefault("found", [])
        return data
    except (json.JSONDecodeError, OSError, ValueError) as exc:
        print(f"[Warning] Could not load '{filepath}' ({exc}). Starting fresh.")
        return default_data


def save_records(data: dict[str, list[dict[str, Any]]], filepath: str = DATA_FILE) -> bool:
    """Persist lost and found records to JSON."""
    try:
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
        return True
    except OSError as exc:
        print(f"[Error] Failed to save records: {exc}")
        return False


def generate_next_id(records: list[dict[str, Any]], prefix: str, start: int = 101) -> str:
    """Generate the next sequential ID like L101 or F102."""
    max_num = start - 1
    for rec in records:
        rec_id = str(rec.get("id", ""))
        match = re.fullmatch(rf"{prefix}(\d+)", rec_id, re.IGNORECASE)
        if match:
            max_num = max(max_num, int(match.group(1)))
    return f"{prefix}{max_num + 1}"


def prompt_non_empty(label: str) -> str:
    while True:
        value = input(f"{label}: ").strip()
        if value:
            return value
        print("Input cannot be empty. Please try again.")


def prompt_srn(label: str = "Enter SRN") -> str:
    while True:
        srn = input(f"{label}: ").strip().upper()
        if SRN_PATTERN.match(srn):
            return srn
        print("Invalid SRN format (expected e.g. PES2U26CS001 / PES2026015-style digits).")


def prompt_date(label: str = "Enter Date (DD-MM-YYYY)") -> str:
    while True:
        date_str = input(f"{label}: ").strip()
        if DATE_PATTERN.match(date_str):
            try:
                datetime.strptime(date_str, "%d-%m-%Y")
                return date_str
            except ValueError:
                pass
        print("Invalid date. Use DD-MM-YYYY (e.g., 03-12-2026).")


def prompt_category() -> str:
    print("Select Category:")
    for key, name in CATEGORIES.items():
        print(f"  {key}. {name}")
    while True:
        choice = input("Category number: ").strip()
        if choice in CATEGORIES:
            return CATEGORIES[choice]
        print("Invalid category. Choose 1-5.")


def tokenize(text: str) -> set[str]:
    """Extract normalized keyword tokens using regex and set filtering."""
    tokens = {t.lower() for t in re.findall(r"[a-zA-Z0-9]+", text)}
    return {t for t in tokens if len(t) > 1 and t not in STOPWORDS}


def report_lost_item(data: dict[str, list[dict[str, Any]]]) -> None:
    print("\n--- REPORT LOST ITEM ---")
    reporter_name = prompt_non_empty("Enter Student Name")
    srn = prompt_srn("Enter SRN")
    item_name = prompt_non_empty("Enter Item Name")
    category = prompt_category()
    location = prompt_non_empty("Enter Last Seen Location")
    date_lost = prompt_date("Enter Date Lost (DD-MM-YYYY)")
    description = input("Enter Description: ").strip()

    item_id = generate_next_id(data["lost"], "L")
    record = {
        "id": item_id,
        "type": "Lost",
        "reporter_name": reporter_name,
        "srn": srn,
        "item_name": item_name,
        "category": category,
        "location": location,
        "date": date_lost,
        "description": description,
        "status": "Pending",
    }
    data["lost"].append(record)
    save_records(data)

    print("\nLost item reported successfully!")
    print(f"Lost Item ID: {item_id}")
    print(f"Status: {record['status']}")


def report_found_item(data: dict[str, list[dict[str, Any]]]) -> None:
    print("\n--- REPORT FOUND ITEM ---")
    finder_name = prompt_non_empty("Enter Finder Name")
    srn = prompt_srn("Enter SRN")
    item_name = prompt_non_empty("Enter Item Name")
    category = prompt_category()
    location = prompt_non_empty("Enter Found Location")
    date_found = prompt_date("Enter Date Found (DD-MM-YYYY)")
    description = input("Enter Description: ").strip()

    item_id = generate_next_id(data["found"], "F")
    record = {
        "id": item_id,
        "type": "Found",
        "finder_name": finder_name,
        "srn": srn,
        "item_name": item_name,
        "category": category,
        "location": location,
        "date": date_found,
        "description": description,
        "status": "Available",
    }
    data["found"].append(record)
    save_records(data)

    print("\nFound item reported successfully!")
    print(f"Found Item ID: {item_id}")
    print(f"Status: {record['status']}")


def search_items(data: dict[str, list[dict[str, Any]]]) -> None:
    print("\n--- SEARCH ITEM ---")
    keyword = input("Enter item name or keyword (optional): ").strip().lower()
    cat_filter = input("Filter by category name/number (optional): ").strip()
    location_filter = input("Filter by location (optional): ").strip().lower()

    if cat_filter in CATEGORIES:
        category_target = CATEGORIES[cat_filter].lower()
    else:
        category_target = cat_filter.lower()

    combined = data["lost"] + data["found"]
    predicate = lambda rec: (
        (not keyword or keyword in " ".join([
            rec.get("item_name", ""),
            rec.get("description", ""),
            rec.get("id", ""),
        ]).lower())
        and (not category_target or category_target in rec.get("category", "").lower())
        and (not location_filter or location_filter in rec.get("location", "").lower())
    )

    results = list(filter(predicate, combined))
    print(f"\nSearch Results ({len(results)}):")
    if not results:
        print("No matching items found.")
        return

    for idx, rec in enumerate(results, start=1):
        print(f"{idx}. Item ID: {rec['id']}")
        print(f"   Item Name: {rec['item_name']}")
        print(f"   Category: {rec['category']}")
        print(f"   Location: {rec['location']}")
        print(f"   Date: {rec['date']}")
        print(f"   Status: {rec['status']}")


def view_items_table(records: list[dict[str, Any]], title: str, total_label: str) -> None:
    print(f"\n========== {title} ==========")
    print(f"{'ID':<8} {'ITEM NAME':<22} {'LOCATION':<18} {'STATUS':<10}")
    print("-" * 62)
    for rec in records:
        print(
            f"{rec['id']:<8} "
            f"{rec['item_name'][:21]:<22} "
            f"{rec['location'][:17]:<18} "
            f"{rec['status']:<10}"
        )
    print(f"\n{total_label}: {len(records)}")
    print("=" * 62)


def compute_match_score(lost: dict[str, Any], found: dict[str, Any]) -> tuple[float, list[str]]:
    """Compute a simple 0.0-1.0 match score between a lost and found record."""
    reasons: list[str] = []
    score = 0.0

    if lost["category"].lower() == found["category"].lower():
        score += 0.35
        reasons.append("same category")

    if lost["location"].strip().lower() == found["location"].strip().lower():
        score += 0.25
        reasons.append("same location")

    lost_tokens = tokenize(f"{lost['item_name']} {lost.get('description', '')}")
    found_tokens = tokenize(f"{found['item_name']} {found.get('description', '')}")
    union = lost_tokens | found_tokens
    if union:
        overlap = lost_tokens & found_tokens
        jaccard = len(overlap) / len(union)
        score += 0.40 * jaccard
        if overlap:
            reasons.append(f"keywords: {', '.join(sorted(overlap))}")

    return round(min(score, 1.0), 2), reasons


def find_possible_matches(data: dict[str, list[dict[str, Any]]], threshold: float = 0.45) -> list[dict[str, Any]]:
    matches: list[dict[str, Any]] = []
    for lost in data["lost"]:
        for found in data["found"]:
            score, reasons = compute_match_score(lost, found)
            if score >= threshold:
                matches.append({
                    "lost_id": lost["id"],
                    "found_id": found["id"],
                    "lost_item": lost["item_name"],
                    "found_item": found["item_name"],
                    "score": score,
                    "reasons": reasons,
                })

    matches.sort(key=lambda m: m["score"], reverse=True)
    return matches


def display_matches(data: dict[str, list[dict[str, Any]]]) -> None:
    matches = find_possible_matches(data)
    print("\n--- POSSIBLE MATCHES ---")
    if not matches:
        print("No strong matches found above threshold.")
        return

    for i, m in enumerate(matches, start=1):
        reason_str = "; ".join(m["reasons"]) if m["reasons"] else "general similarity"
        print(
            f"{i}. {m['lost_id']} ({m['lost_item']}) <-> "
            f"{m['found_id']} ({m['found_item']}) | "
            f"Score: {m['score']:.2f} | {reason_str}"
        )


def view_summary_report(data: dict[str, list[dict[str, Any]]]) -> None:
    lost = data["lost"]
    found = data["found"]
    matches = find_possible_matches(data)

    pending_lost = sum(1 for r in lost if r.get("status") == "Pending")
    available_found = sum(1 for r in found if r.get("status") == "Available")

    categories = {r["category"] for r in (lost + found) if r.get("category")}
    locations = {r["location"] for r in (lost + found) if r.get("location")}

    print("\n========== SUMMARY REPORT ==========")
    print(f"Total Lost Items     : {len(lost)} (Pending: {pending_lost})")
    print(f"Total Found Items    : {len(found)} (Available: {available_found})")
    print(f"Possible Matches     : {len(matches)}")
    print(f"Unique Categories    : {', '.join(sorted(categories)) or 'None'}")
    print(f"Unique Locations     : {', '.join(sorted(locations)) or 'None'}")
    print("=" * 34)


def print_menu() -> None:
    print("\n" + "=" * 46)
    print("           SMART CAMPUS")
    print("   Lost & Found Management System")
    print("  Welcome to Campus Lost & Found Portal")
    print("=" * 46)
    print("  1. Report a Lost Item")
    print("  2. Report a Found Item")
    print("  3. Search for an Item")
    print("  4. View All Lost Items")
    print("  5. View All Found Items")
    print("  6. Find Possible Matches")
    print("  7. View Summary Report")
    print("  8. Exit")
    print("=" * 46)


def main() -> None:
    data = load_records()

    actions = {
        "1": lambda: report_lost_item(data),
        "2": lambda: report_found_item(data),
        "3": lambda: search_items(data),
        "4": lambda: view_items_table(data["lost"], "LOST ITEMS", "Total Lost Items"),
        "5": lambda: view_items_table(data["found"], "FOUND ITEMS", "Total Found Items"),
        "6": lambda: display_matches(data),
        "7": lambda: view_summary_report(data),
    }

    while True:
        print_menu()
        choice = input("Enter your choice: ").strip()
        if choice == "8":
            save_records(data)
            print("Records saved. Exiting...")
            break
        action = actions.get(choice)
        if action:
            action()
        else:
            print("Invalid choice. Please enter a number from 1 to 8.")


if __name__ == "__main__":
    main()