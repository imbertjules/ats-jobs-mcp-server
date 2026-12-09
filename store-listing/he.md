# Store listing — עברית

## Title

שרת MCP למשרות: Greenhouse, Lever ו-Ashby

## Short description (≤300 characters)

תנו לסוכן ה-AI שלכם גישה חיה למשרות פתוחות בכל חברה שמגייסת דרך Greenhouse, Lever או Ashby. שרת MCP עם שני tools: חיפוש משרות וזיהוי ה-ATS של החברה. נתונים אחידים ונקיים, תשלום לפי תוצאה וללא מנוי.

## SEO description (145–155 characters)

שרת MCP לסוכני AI: שליפה חיה של משרות פתוחות ועדכניות מ-Greenhouse, Lever ו-Ashby, עם זיהוי אוטומטי של מערכת ה-ATS. משלמים רק לפי תוצאה, בלי מנוי חודשי.

## README

# שרת MCP למשרות: Greenhouse, Lever ו-Ashby

תנו לסוכן ה-AI שלכם (Claude, ChatGPT, Cursor, n8n או כל לקוח MCP אחר) גישה חיה ל**משרות פתוחות בכל חברה** שמגייסת דרך **Greenhouse, Lever או Ashby**. הסוכן מעביר שמות של חברות, השרת מזהה את מערכת ה-ATS שהן משתמשות בה, ומחזיר נתוני משרות נקיים ואחידים.

## Tools

| Tool | מה הוא מחזיר |
| --- | --- |
| `search_company_jobs` | משרות פתוחות של עד 25 חברות בקריאה אחת: שם המשרה, מיקום, סימון עבודה מרחוק, מחלקה, סוג העסקה, שכר (כשהוא מפורסם), תאריך פרסום וכתובת URL להגשת מועמדות. מסננים: מילת מפתח, מיקום, עבודה מרחוק בלבד. |
| `detect_company_ats` | באיזו מערכת ATS כל חברה משתמשת (Greenhouse, Lever או Ashby) וכמה משרות פתוחות יש לה כרגע. |

## דוגמאות לפרומפטים

- "הצג את כל משרות ההנדסה הפתוחות ב-Stripe, ב-Notion וב-Linear שאפשר לעבוד בהן מרחוק."
- "מבין 20 סטארטאפים בתחום הפינטק, אילו מהם מגייסים כרגע מעצב מוצר בלונדון?"
- "כמה משרות פתוחות יש ל-Ramp עכשיו, ובאילו מחלקות?"

## חיבור

הוסיפו את הכתובת הבאה ללקוח ה-MCP שלכם, עם טוקן ה-API של Apify שלכם כ-bearer token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

אפשר גם להשתמש בשרת ה-MCP של Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## אירוח מנוהל או אירוח עצמי

- **אירוח מנוהל (הכי פשוט):** משתמשים בכתובת שלמעלה ב-[Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). אין צורך להתקין דבר, ומשלמים לפי תוצאה.
- **אירוח עצמי:** המאגר הזה הוא קוד המקור המלא של ה-Actor ב-Apify (TypeScript, Streamable HTTP בכתובת `/mcp`). אפשר לפרוס אותו לחשבון ה-Apify שלכם באמצעות `apify push`.

### הגדרות Claude Desktop / Cursor

```json
{
  "mcpServers": {
    "ats-jobs-mcp-server": {
      "url": "https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

## תמחור

תשלום לפי תוצאה, ללא מנוי:

- $0.001 לכל משרה שמוחזרת
- $0.002 לכל חברה שזוהתה

חיפוש ב-3 חברות עם 40 משרות מתאימות עולה כ-$0.04.

## מקור הנתונים

רק ממשקי ה-API הציבוריים והרשמיים של לוחות המשרות של Greenhouse, Lever ו-Ashby. ללא התחברות, ללא קובצי cookie וללא מידע אישי.

צריכים ייצוא מרוכז ולא tool לסוכן? השתמשו ב-[Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

מתוחזק על ידי Jules Imbert. יש שאלות, או חסרה לכם מערכת ATS? פתחו issue במאגר הזה.
