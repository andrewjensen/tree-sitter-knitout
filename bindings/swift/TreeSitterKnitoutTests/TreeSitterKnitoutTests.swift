import XCTest
import SwiftTreeSitter
import TreeSitterKnitout

final class TreeSitterKnitoutTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_knitout())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Knitout grammar")
    }
}
