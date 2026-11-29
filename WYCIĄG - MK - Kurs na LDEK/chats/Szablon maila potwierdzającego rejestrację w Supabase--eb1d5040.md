# Szablon maila potwierdzającego rejestrację w Supabase

## Human

Przygotuj mi templatkę do Supabase do maila do potiwerdzenia rejestracji, obecnie to:

<h2>Confirm your signup</h2>
<p>Follow this link to confirm your user:</p>
<p><a href="{{ .ConfirmationURL }}">Confirm your mail</a></p>


więc kasztan xDD

Musi byc ladne i po polsku + wraz z tematem

## Assistant

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

No to lecimy, robię Ci całość w brandzie Kurs na LDEK — ciemne tło, gold akcent, DM Serif w nagłówku, bez emoji, po polsku, na luzie ale poważnie. Standardowy table-based HTML, żeby działało wszędzie od Gmaila po starego Outlooka.

## Temat maila (Subject)

```
Potwierdź swój adres — Kurs na LDEK
```

Krótko, konkretnie, brand widoczny. Jak chcesz wariację z hookiem to na końcu daję alternatywy.

## Preheader (opcjonalnie, ale warto)

W Supabase template preheader siedzi w pierwszych ~90 znakach ukrytym divem — już to wkleiłem w HTML poniżej. To ten tekst, który Gmail/Apple Mail pokazują obok subjectu na liście maili.

## HTML do wklejenia w Supabase → Authentication → Email Templates → Confirm signup

```html
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html lang="pl" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="color-scheme" content="dark light">
  <meta name="supported-color-schemes" content="dark light">
  <title>Potwierdź swój adres — Kurs na LDEK</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td, a { font-family: Georgia, 'Times New Roman', serif !important; }
  </style>
  <![endif]-->
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap');
    body { margin: 0; padding: 0; width: 100% !important; background-color: #002A27; }
    table { border-collapse: collapse; }
    img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
    a { text-decoration: none; }
    .btn:hover { background-color: #d9b85a !important; }
    @media only screen and (max-width: 620px) {
      .container { width: 100% !important; padding: 16px !important; }
      .px { padding-left: 24px !important; padding-right: 24px !important; }
      .h1 { font-size: 26px !important; line-height: 1.25 !important; }
      .btn-td a { display: block !important; width: 100% !important; box-sizing: border-box; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#002A27;font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#E8E0D0;">

  <!-- Preheader (ukryty tekst w preview skrzynki) -->
  <div style="display:none;font-size:1px;color:#002A27;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">
    Jeden klik i jesteś w środku. Każde pytanie przybliża Cię do celu.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#002A27;">
    <tr>
      <td align="center" style="padding:32px 16px;">

        <!-- Kontener 600px -->
        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background-color:#0a2322;border:1px solid #163b39;border-radius:14px;overflow:hidden;">

          <!-- Header z wordmark -->
          <tr>
            <td class="px" align="left" style="padding:32px 40px 8px 40px;">
              <span style="font-family:'DM Serif Display',Georgia,'Times New Roman',serif;font-size:22px;color:#C9A84C;letter-spacing:0.2px;">
                Kurs na LDEK
              </span>
            </td>
          </tr>

          <!-- Cienka złota linia -->
          <tr>
            <td class="px" style="padding:0 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="height:1px;background-color:#274E34;line-height:1px;font-size:1px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Headline + tresc -->
          <tr>
            <td class="px" align="left" style="padding:32px 40px 8px 40px;">
              <h1 class="h1" style="margin:0 0 16px 0;font-family:'DM Serif Display',Georgia,'Times New Roman',serif;font-size:30px;line-height:1.2;color:#E8E0D0;font-weight:400;">
                Witaj na pokładzie.
              </h1>
              <p style="margin:0 0 12px 0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#E8E0D0;">
                Konto zostało założone — został ostatni krok, żeby je aktywować. Kliknij przycisk poniżej i potwierdź swój adres e-mail.
              </p>
              <p style="margin:0 0 28px 0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#8B9E8B;">
                Zajmie to dosłownie sekundę. Potem już tylko nauka.
              </p>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td class="px" align="left" style="padding:0 40px 32px 40px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="btn-td" align="center" bgcolor="#C9A84C" style="border-radius:8px;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="{{ .ConfirmationURL }}" style="height:48px;v-text-anchor:middle;width:280px;" arcsize="17%" stroke="f" fillcolor="#C9A84C">
                      <w:anchorlock/>
                      <center style="color:#051615;font-family:Arial,sans-serif;font-size:15px;font-weight:600;">Potwierdź adres e-mail</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-- -->
                    <a class="btn" href="{{ .ConfirmationURL }}"
                       style="display:inline-block;padding:14px 32px;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:15px;font-weight:600;color:#051615;background-color:#C9A84C;border-radius:8px;text-decoration:none;letter-spacing:0.2px;">
                      Potwierdź adres e-mail
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Fallback link -->
          <tr>
            <td class="px" align="left" style="padding:0 40px 32px 40px;">
              <p style="margin:0 0 8px 0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#5a7a6a;">
                Przycisk nie działa? Wklej ten link do przeglądarki:
              </p>
              <p style="margin:0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;word-break:break-all;">
                <a href="{{ .ConfirmationURL }}" style="color:#367368;text-decoration:underline;">{{ .ConfirmationURL }}</a>
              </p>
            </td>
          </tr>

          <!-- Co dalej / mała sekcja -->
          <tr>
            <td class="px" style="padding:0 40px 32px 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#003932;border-radius:10px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 10px 0;font-family:'DM Serif Display',Georgia,serif;font-size:16px;color:#C9A84C;">
                      Co Cię czeka po zalogowaniu
                    </p>
                    <p style="margin:0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:13px;line-height:1.65;color:#E8E0D0;">
                      Adaptacyjny silnik ANTARES dopasowuje pytania do Twojego poziomu, FSRS pilnuje powtórek, a Ty masz pełną kontrolę nad postępem. Bez ściemy, bez papierowych skryptów.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Bezpieczeństwo / nie ty? -->
          <tr>
            <td class="px" style="padding:0 40px 28px 40px;">
              <p style="margin:0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.55;color:#5a7a6a;">
                To nie Ty zakładałeś konto? Po prostu zignoruj tę wiadomość — bez kliknięcia w link nic się nie wydarzy.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="px" style="padding:0 40px 32px 40px;border-top:1px solid #163b39;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding-top:24px;">
                    <p style="margin:0 0 6px 0;font-family:'DM Serif Display',Georgia,serif;font-size:13px;color:#C9A84C;font-style:italic;">
                      Każde pytanie przybliża Cię do celu.
                    </p>
                    <p style="margin:0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:11px;line-height:1.5;color:#5a7a6a;">
                      Kurs na LDEK · platforma do nauki przed egzaminem dentystycznym<br>
                      <a href="https://kursnaldek.pl" style="color:#367368;text-decoration:none;">kursnaldek.pl</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>

        <!-- Zewnętrzny mini-footer -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">
          <tr>
            <td align="center" style="padding:20px 16px 0 16px;">
              <p style="margin:0;font-family:'DM Sans',Helvetica,Arial,sans-serif;font-size:10px;line-height:1.5;color:#5a7a6a;">
                Tę wiadomość wysłaliśmy, bo ktoś (najprawdopodobniej Ty) podał ten adres podczas rejestracji na kursnaldek.pl.
              </p>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>

</body>
</html>
```

## Co warto wiedzieć / na co uważać

**Zmienne Supabase które tu są:** tylko `{{ .ConfirmationURL }}` — to ta sama, której używałeś. Jak chcesz dodać imię użytkownika, masz dostęp do `{{ .Data.display_name }}` (bo w `registerAction` zapisujesz `display_name` w `options.data`). Wtedy headline możesz zmienić na:

```html
<h1 class="h1" style="...">Witaj na pokładzie, {{ .Data.display_name }}.</h1>
```

Ale uwaga — jak ktoś zarejestruje się bez wypełnienia (np. przez OAuth w przyszłości), to wyjdzie "Witaj na pokładzie, ." więc lepiej zostawić wersję bez imienia, albo zrobić Go-template fallback:

```
{{ if .Data.display_name }}, {{ .Data.display_name }}{{ end }}
```

**Outlook fallback:** dorzuciłem VML-owy `v:roundrect` w warunkowych komentarzach `<!--[if mso]>`, dzięki czemu w Outlooku 2007–2019 przycisk się wyrenderuje jako pełnokolorowy prostokąt zamiast linijki tekstu. Bez tego klasyk: w Outlooku button znika.

**Dark mode kompatybilność:** w nagłówku siedzi `color-scheme` i `supported-color-schemes` na `dark light`, więc Gmail/Apple Mail nie będą nadpisywać kolorów. W Outlook.com mogą się trochę zachować inaczej (forsują własny tryb), ale czytelnie zostanie.

**Google Fonts w mailu:** Outlook desktop ich nie pobierze i wróci do fallbacka (Georgia dla serif, Arial dla sans). To jest OK i wygląda spójnie. Apple Mail i Gmail pobiorą DM Sans/Serif normalnie.

**SiteURL:** w stopce zahardcodowałem `kursnaldek.pl`. Jak chcesz dynamicznie, to wal `{{ .SiteURL }}` — będzie brane z konfiguracji Supabase.

## Gdzie to wkleić w Supabase

1. Dashboard → **Authentication** → **Email Templates**
2. Zakładka **Confirm signup**
3. Subject heading → wklej: `Potwierdź swój adres — Kurs na LDEK`
4. Message body (HTML) → wklej cały HTML powyżej
5. Save

## Alternatywne tematy jakbyś chciał coś z hookiem

- `Jeden klik dzieli Cię od pierwszej sesji nauki` — bardziej action-oriented
- `Kurs na LDEK — aktywuj konto` — sucho i konkretnie
- `Twoje konto czeka — potwierdź adres` — neutralnie

Mój typ: zostaw to co dałem na górze (`Potwierdź swój adres — Kurs na LDEK`). Spam filtry to lubią, brand widoczny, user wie o co chodzi w 0.3 sekundy.

---

Jak chcesz, mogę od razu walnąć takie same szablony dla **Reset Password**, **Magic Link**, **Change Email Address** i **Invite User** — wszystkie w tym samym brandzie, żeby było spójnie. Daj znać które robimy następne.
