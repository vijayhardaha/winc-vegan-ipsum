#!/usr/bin/env node

const LOREM_WORDS =
  'ad.adipisicing.aliqua.aliquip.amet.anim.aute.cillum.commodo.consectetur.consequat.culpa.cupidatat.deserunt.do.dolor.dolore.duis.ea.eiusmod.elit.enim.esse.est.et.eu.ex.excepteur.exercitation.fugiat.id.in.incididunt.ipsum.irure.labore.laboris.laborum.Lorem.magna.minim.mollit.nisi.non.nostrud.nulla.occaecat.officia.pariatur.proident.qui.quis.reprehenderit.sint.sit.sunt.tempor.ullamco.ut.velit.veniam.voluptate'.split(
    '.'
  );

const VEGAN_WORDS =
  'plant.vegan.kindness.crueltyfree.herbivore.compassion.earth.dairyfree.justice.respect.peace.love.greens.fruit.vegetable.freedom.life.rights.sanctuary.nonviolence.care.conscious.ethics.climate.truth.plants.health.wholefood.clean.veggie.legumes.fiber.avocado.soy.tofu.tempeh.lentils.coconut.nutrients.plantpower.choices.saving.sustain.grain.beans.peas.quinoa.broccoli.kale.lettuce.radish.basil.mint.ginger.turmeric.natural.organic.kind'.split(
    '.'
  );

const VIRTUE_WORDS =
  'kindness.compassion.empathy.mercy.respect.gentleness.care.love.peace.justice.fairness.awareness.forgiveness.integrity.nonviolence.harmony.mindfulness.humility.patience.sincerity.tolerance.understanding.altruism.grace.generosity.helpfulness.selflessness.support.comfort.sympathy.warmth.charity.unity.positivity'.split(
    '.'
  );

const FOOD_WORDS =
  'tofu.tempeh.soymilk.almondmilk.oatmilk.vegan-burger.vegan-cheese.jackfruit.quinoa.bowl.lentil.soup.smoothie.nut.chia.pudding.granola.plant-based.vegan-yogurt.vegan-pizza.coconut.chickpea.curry.soba.noodles.pancake.avocado.toast.vegetable'.split(
    '.'
  );

const VEGETABLE_WORDS =
  'broccoli.kale.spinach.lettuce.cabbage.beetroot.carrot.radish.turnip.cauliflower.zucchini.bell.pepper.cucumber.eggplant.okra.tomato.green.beans.peas.sweet.potato.pumpkin.asparagus.artichoke.brussels.sprouts.chard.fennel.leek.parsnip.celery.shallot.corn.bamboo.shoots.beet.greens.mustard.scallions.radicchio.snow.onion.squash'.split(
    '.'
  );

const WORDS = Array.from(new Set([...LOREM_WORDS, ...VEGAN_WORDS, ...VIRTUE_WORDS, ...FOOD_WORDS, ...VEGETABLE_WORDS]));

const SENTENCE_LOWER_BOUND = 5;
const SENTENCE_UPPER_BOUND = 15;
const PARAGRAPH_LOWER_BOUND = 3;
const PARAGRAPH_UPPER_BOUND = 7;
const LINE_ENDING = process.platform === 'win32' ? '\r\n' : '\n';

/**
 * Returns a random integer between `min` and `max`, both inclusive.
 *
 * @param {number} min - The lower bound.
 * @param {number} max - The upper bound.
 * @returns {number} The random integer.
 */
function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * Picks a random word from the vegan word list.
 *
 * @returns {string} The selected word.
 */
function pickWord() {
  return WORDS[randomInteger(0, WORDS.length - 1)];
}

/**
 * Generates a single sentence of vegan ipsum.
 *
 * @returns {string} The generated sentence.
 */
function generateSentence() {
  const wordCount = randomInteger(SENTENCE_LOWER_BOUND, SENTENCE_UPPER_BOUND);
  const words = Array.from({ length: wordCount }, pickWord).join(' ');
  const sentence = `${words.charAt(0).toUpperCase()}${words.slice(1)}.`;

  return sentence;
}

/**
 * Generates a single paragraph of vegan ipsum.
 *
 * @returns {string} The generated paragraph.
 */
function generateParagraph() {
  const sentenceCount = randomInteger(PARAGRAPH_LOWER_BOUND, PARAGRAPH_UPPER_BOUND);

  return Array.from({ length: sentenceCount }, generateSentence).join(' ');
}

/**
 * Generates vegan ipsum text for the requested unit and count.
 *
 * @param {'sentences' | 'paragraphs'} units - The unit to generate.
 * @param {number} count - The number of units to generate.
 * @returns {string} The generated text.
 */
function generateText(units, count) {
  if (units === 'paragraphs') {
    return Array.from({ length: count }, generateParagraph).join(LINE_ENDING);
  }

  return Array.from({ length: count }, generateSentence).join(' ');
}

const [units = 'sentences', rawCount = '1'] = process.argv.slice(2);
const parsedCount = Number.parseInt(rawCount, 10);
const count = Number.isNaN(parsedCount) || parsedCount < 1 ? 1 : parsedCount;

if (units !== 'sentences' && units !== 'paragraphs') {
  process.stderr.write(`Unsupported unit: ${units}\n`);
  process.exit(1);
}

process.stdout.write(generateText(units, count));
