# Portfolio guide

## Files
| File | Isme kya badlein |
|---|---|
| `js/data.js` | email, typing roles, skills, projects |
| `index.html` | naam, About text, Contact text |
| `css/style.css` | colors, fonts, design |
| `js/script.js` | animations (bina zarurat mat chhedo) |
| `assets/photo.jpg` | aapki photo |
| `assets/resume.pdf` | aapka resume |
| `assets/projects/` | project images |

## GitHub par live karna (purani portfolio replace)
1. Purani portfolio repo kholo. Pehle backup lo: **Code > Download ZIP**.
2. Purani files delete karo. Agar `CNAME` file hai (custom domain), to use rehne do.
3. Is ZIP ko computer par **extract** karo.
4. Repo me **Add file > Upload files**, phir extract kiye folder ke **andar ki** saari files aur folders drag karo. ZIP ya bahar wala folder upload mat karna.
5. **Commit changes** dabao. `index.html` repo me sabse upar (root) dikhna chahiye.
6. **Settings > Pages > Source: Deploy from a branch > main, / (root) > Save**.
7. Kuch minute baad link wahin Pages settings me dikhega.

## Update kaise karein
GitHub par file kholo > pencil (Edit) icon > badlo > **Commit changes**. Kuch minute baad site par `Ctrl+F5` dabao.

- **Photo ya resume:** naya file **usi naam** se upload karo (`photo.jpg`, `resume.pdf`).
- **Skill jodna:** `data.js` me `SKILLS` me nayi line: `["⭐", "TensorFlow"],`
- **Project jodna:** `data.js` me `PROJECTS` ke last `}` ke baad comma lagao, phir ye paste karo:

```js
  {
    n: "Project name",
    d: "Project kya karta hai.",
    t: "Python, TensorFlow",
    tags: "python ml dl",
    image: "",
    icon: "🧠",
    l: "",
    g: "https://github.com/mayurofficial-tech/REPO",
    v: "",
    c: String.raw`code yahan likho`
  }
```

`l` = live demo link, `v` = video link, `image` = jaise `assets/projects/name.jpg`. Khali chhodne par button ya image nahi dikhegi.

## Computer par test
Folder me terminal kholo, `python -m http.server` chalao aur `http://localhost:8000` kholo. Seedha double-click karne par resume preview nahi chalega.
