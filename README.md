# Visual Forge

Build the initial UI/UX foundation for a professional visual web-development library

I want you to design and build the first polished frontend prototype for a platform that helps web developers and designers discover ready-made UI components, animations, icons, effects, color palettes, typography systems, and design-system assets.

This is NOT an AI-first code generator.

The core product philosophy is:

Browse visually → Preview → Customize → Copy ready-made code or copy a predefined implementation prompt.

Every component, animation, icon, or visual effect will eventually have curated, prebuilt code and curated prompts for supported frameworks. AI may later be used only as an optional adaptation layer, not as the primary source of implementation.

Product concept

Think of the product as a combination of the useful ideas behind:

21st.dev for browsing UI components and implementations

LottieFiles for motion and animation discovery

useAnimations for animated micro-icons

Coolors Visualizer for applying color palettes to realistic UI examples

Do NOT copy their branding or layouts.

Create an original premium product experience.

The platform should feel like a serious professional tool for developers, UI designers, agencies, and product teams.

Technology for this prototype

Use:

React

TypeScript

Tailwind CSS

reusable components

clean component architecture

This is currently a frontend prototype.

Do not build a real backend.

Use structured mock data so that the frontend can later be connected to Laravel APIs.

Avoid hardcoding content directly throughout page components.

Create reusable data structures for:

categories

components

animations

icons

palettes

tags

Design direction

The visual language should feel:

premium

modern

highly polished

developer-focused

clean

spacious

visual-first

fast

professional rather than playful

Avoid excessive gradients, excessive glassmorphism, oversized rounded cards everywhere, or a generic AI startup look.

Use subtle depth, borders, shadows, hover states, and motion.

The UI should feel closer to a professional design/developer tool.

Support both:

Light mode

Dark mode

Design the architecture so RTL can be supported later.

Core navigation

Create a desktop application-style header/navigation.

Main navigation:

Explore

Components

Sections

Animations

Icons

Colors

Typography

Effects

Templates

Also include:

global search

theme switcher

favorites/collections icon

user/profile placeholder

Keep navigation usable and elegant rather than overcrowded.

Homepage

Create a strong discovery-focused homepage.

Hero section

Headline concept:

Build better interfaces, visually.

Supporting copy should communicate that users can discover production-ready interface assets, preview them, customize them, and copy implementation code.

Include a large command-palette-style search field.

Placeholder examples:

Search buttons, animations, icons...

Try “animated pricing card”

Try “minimal dark navbar”

Add small search suggestion chips underneath.

Examples:

Buttons

Hero Sections

Hover Effects

Animated Icons

Dark UI

Color Palettes

Do not make the hero excessively tall.

The product should become useful quickly.

Featured / trending area

Directly below the hero, create a visual browsing section.

Tabs:

Trending

New

Popular

Display a responsive card grid of UI components.

Each component card should show:

live-looking visual preview

component name

category

tags

framework badges

favorite button

Example components:

Magnetic Button

Gradient Border Card

Glass Navbar

Animated Pricing Card

Spotlight Hero

Floating Dock

Bento Features

Shimmer Button

Component previews must visually resemble real UI elements instead of placeholder rectangles.

Category browser

Create an elegant category browsing area.

Categories:

Buttons

Navigation

Cards

Forms

Hero

Pricing

Testimonials

Footers

Loaders

Tables

Modals

Tabs

Each category should have:

icon

name

number of items

subtle preview

Component detail page

This page is very important.

Create a sample route for:

Magnetic Button

Use a professional developer-tool layout.

Top area

Include:

component name

description

category

tags

favorite/save

copy code button

Main workspace

Create three conceptual areas:

1. Preview

Large interactive preview canvas.

Controls for preview background:

Light

Dark

Checker / neutral

Device controls:

Desktop

Tablet

Mobile

2. Customize panel

Include realistic controls such as:

label text

primary color

size

border radius

animation strength

animation duration

icon toggle

Changes should update the preview locally.

3. Code panel

Tabs:

Tailwind

HTML/CSS

React

Laravel Blade

You do not need to create production implementations yet.

Use realistic example code for the prototype.

Include:

syntax-style code area

Copy button

Also add another tab or action:

Implementation Prompt

It should display a predefined prompt explaining how a developer can implement this exact component.

Important:

The prompt is curated/predefined content, NOT generated dynamically by AI.

Animations library page

Create a dedicated /animations page.

Categories:

Hover

Click

Entrance

Scroll

Loading

Text

Background

Page Transition

Show animation cards with live visual previews.

Example items:

Fade Up

Blur Reveal

Magnetic Hover

Ripple Click

Shimmer Sweep

Floating Motion

Scroll Reveal

Text Gradient Flow

Cards should clearly communicate motion visually.

Provide Play / Replay interactions where appropriate.

Icons page

Create a dedicated animated icon browsing experience.

Grid examples:

Menu

Search

Close

Heart

Bookmark

Bell

Download

Upload

Settings

Arrow

Check

Loader

Hovering or clicking an icon should demonstrate a subtle animation.

Include filters:

Static

Animated

Outline

Filled

Colors page

This is one of the most important prototype experiences.

Create a Color Lab inspired by the usability concept of palette visualizers, but with an original layout.

Allow users to edit a five-color palette.

Example palette:

#0F172A
#2563EB
#38BDF8
#F8FAFC
#FFFFFF

Display editable color swatches.

Provide controls:

Randomize

Lock color

Add/remove color

Copy hex

Live visualizer

Beside or below the palette controls, render a realistic website preview.

The demo UI should contain:

navbar

hero

CTA buttons

cards

statistics

small dashboard/chart area

footer

Changing palette colors must immediately update the visualizer.

Provide preview tabs:

SaaS

Dashboard

Ecommerce

The visualizer is more important than decorative marketing content.

Palette output

Display semantic token suggestions:

Primary

Secondary

Accent

Background

Surface

Text

Muted

Border

Also show example output tabs:

CSS Variables

Tailwind

JSON

This can use static/local generated values.

No AI is required.

Explore page

Create a unified Explore page mixing multiple asset types.

Sections/cards may include:

UI Components

Animations

Animated Icons

Palettes

Effects

Include filters for:

Type

Category

Style

Framework

Dark mode

Animated

Make the browsing system scalable for thousands of future assets.

Collections interaction

Add a lightweight mock collections experience.

When clicking Save on an item, allow users to save to collections such as:

My Website

Dashboard Ideas

Animations

Favorites

No backend needed.

Use local state.

Search experience

Global search should open a polished command-palette modal.

Search mock data from multiple asset types.

Group results:

Components
Animations
Icons
Colors

Example query:

“button”

Show matched results with thumbnail, title, and type.

Keyboard-friendly UI is preferred.

Architecture requirements

Please create reusable UI primitives and avoid monolithic pages.

Suggested organization:

components/
ui/
layout/
library/
preview/
color-lab/
search/

data/
components.ts
animations.ts
icons.ts
palettes.ts
categories.ts

pages or routes:
/
/explore
/components
/components/magnetic-button
/animations
/icons
/colors

Keep the code clean enough that the frontend can later be integrated with a Laravel backend.

Design system foundation

Create reusable tokens for:

colors

typography

spacing

radius

borders

shadows

Use semantic color naming.

Examples:

background
surface
surface-muted
foreground
muted
border
primary
primary-foreground
accent

Do not couple the entire UI to arbitrary hardcoded colors.

Responsive requirements

The prototype must work well at:

large desktop

laptop

tablet

mobile

The component detail workspace may stack vertically on small screens.

Make navigation responsive.

Accessibility

Include:

visible focus states

keyboard-friendly controls

adequate contrast

semantic buttons

labels for interactive controls

reduced-motion-friendly implementation where possible

Important product constraints

Do not build an AI chat interface.

Do not make AI the central feature.

Do not add fake “Generate with AI” buttons throughout the product.

Do not rely on AI to turn visual designs into code.

The product is fundamentally a curated visual library of ready-made assets and implementations.

The future implementation model is:

Asset
→ curated preview
→ customization properties
→ curated implementation code
→ curated implementation prompts

Preserve this philosophy throughout the UX.

Prioritize these flows

The prototype must make these three flows feel excellent:

Find a component → preview it → customize it → view/copy code.

Find an animation/icon → preview interaction → view implementation.

Select/edit a color palette → instantly see it applied to a realistic website.

Final quality bar

Do not create a generic landing-page mockup.

Create the beginning of a real scalable product interface.

I should be able to use this prototype as the visual foundation for a production application that will later be implemented with a Laravel backend.

When deciding between adding more marketing content and improving the actual tool experience, prioritize the tool experience.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/13fd185c-11a9-4497-864e-1c12d4408f64).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
