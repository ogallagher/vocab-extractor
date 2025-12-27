import { z } from "zod"
import { writeFile } from "fs/promises"

const WordStemsRaw = z.object({
  wordStemsRaw: z.array(z.string())
})

const TextOccurrence = z.object({
  wordIndex: z.number()
})

const WordStem = z.object({
  value: z.string(),
  occurrences: z.array(TextOccurrence)
})

const WordStems = z.object({
  wordStems: z.array(WordStem)
})

await Promise.all([
  writeFile(
    'typeSchema/WordStemsRaw.json',
    JSON.stringify(WordStemsRaw.toJSONSchema(), undefined, 2)
  ),
  writeFile(
    'typeSchema/WordStems.json',
    JSON.stringify(WordStems.toJSONSchema(), undefined, 2)
  )
])
